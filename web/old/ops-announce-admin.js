/* 30杀公告管理：管理员登录、公告编辑、保存。
 * 安全边界在服务端：RSA-OAEP-256 挑战 + AES-256-GCM 密文、scrypt 密码校验、
 * HttpOnly/Secure/SameSite=Strict Cookie、设备/UA 绑定、同源检查与限速。
 * 浏览器端只持有会话 Cookie，不保存管理员令牌或密码。
 */

const ADMIN_ROOT = "/__admin";
let activeSession = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function setMessage(node, text, kind) {
  if (!node) return;
  node.textContent = text || "";
  node.dataset.kind = kind || "";
  node.hidden = !text;
}

function utf8Bytes(text) {
  return new TextEncoder().encode(String(text));
}

function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function sealLoginPacket(packet, jwk) {
  if (!window.isSecureContext || !window.crypto || !window.crypto.subtle) {
    throw new Error("当前页面不是安全上下文，无法建立加密登录通道");
  }
  const rsaKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["encrypt"]
  );
  const aesKey = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"]
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    utf8Bytes(JSON.stringify(packet))
  );
  const rawKey = await crypto.subtle.exportKey("raw", aesKey);
  const wrappedKey = await crypto.subtle.encrypt(
    { name: "RSA-OAEP" },
    rsaKey,
    rawKey
  );
  return {
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(cipher)),
    key: bytesToBase64(new Uint8Array(wrappedKey)),
  };
}

async function adminFetch(path, options) {
  const opts = Object.assign({}, options || {});
  const headers = Object.assign(
    { Accept: "application/json" },
    opts.headers || {}
  );
  const response = await fetch(path, Object.assign({}, opts, {
    headers,
    credentials: "same-origin",
    cache: "no-store",
  }));
  let body = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try { body = await response.json(); } catch (e) { body = null; }
  }
  return { ok: response.ok, status: response.status, body };
}

async function getAdminSession() {
  try {
    const result = await adminFetch(`${ADMIN_ROOT}/session`);
    if (result.ok && result.body && result.body.ok && result.body.data) {
      activeSession = result.body.data;
      return activeSession;
    }
  } catch (e) {}
  activeSession = null;
  return null;
}

async function adminRequest(path, options) {
  if (!String(path || "").startsWith(`${ADMIN_ROOT}/`)) {
    throw new Error("管理员接口路径不合法");
  }
  return adminFetch(path, options);
}

async function loginAdmin(username, password) {
  const challenge = await adminFetch(`${ADMIN_ROOT}/login-challenge`);
  if (!challenge.ok || !challenge.body || !challenge.body.ok || !challenge.body.data) {
    throw new Error("无法获取登录挑战，请稍后重试");
  }
  const data = challenge.body.data;
  if (data.alg && data.alg !== "RSA-OAEP-256") {
    throw new Error("服务端加密算法不匹配");
  }
  if (!data.publicKey) throw new Error("服务端未提供登录公钥");
  const envelope = await sealLoginPacket({
    u: username,
    p: password,
    cid: data.challengeId,
    n: data.nonce,
    t: Date.now(),
  }, data.publicKey);
  const result = await adminFetch(`${ADMIN_ROOT}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ challengeId: data.challengeId, envelope }),
  });
  if (!result.ok || !result.body || !result.body.ok) {
    const message = result.body && result.body.error ? result.body.error : `登录失败（${result.status}）`;
    const error = new Error(message);
    error.status = result.status;
    throw error;
  }
  activeSession = result.body.data || {};
  return activeSession;
}

async function logoutAdmin() {
  activeSession = null;
  try {
    await adminFetch(`${ADMIN_ROOT}/logout`, { method: "POST" });
  } catch (e) {}
}

async function saveAnnouncement(title, text) {
  const result = await adminFetch(`${ADMIN_ROOT}/announcement`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, text }),
  });
  if (!result.ok || !result.body || !result.body.ok) {
    const message = result.body && result.body.error ? result.body.error : `保存失败（${result.status}）`;
    const error = new Error(message);
    error.status = result.status;
    throw error;
  }
  return result.body.data;
}

function buildOverlay() {
  const overlay = el("div", "announce-admin-overlay");
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "修改公告");

  const panel = el("div", "announce-admin-panel");
  const header = el("div", "announce-admin-header");
  const eyebrow = el("div", "announce-admin-eyebrow", "ADMIN CONSOLE");
  const title = el("h2", "announce-admin-title", "修改公告");
  const closeButton = el("button", "announce-admin-close", "×");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "关闭");
  header.appendChild(eyebrow);
  header.appendChild(title);
  header.appendChild(closeButton);
  panel.appendChild(header);

  const loading = el("div", "announce-admin-loading", "正在校验管理员会话…");
  panel.appendChild(loading);

  // 登录视图
  const loginView = el("div", "announce-admin-view");
  loginView.hidden = true;
  const loginIntro = el("p", "announce-admin-intro", "仅管理员可修改公告。登录后本设备 30 分钟内有效；密码只在浏览器内加密，由服务端校验。");
  const secureBadge = el("div", "announce-admin-badge", "RSA-OAEP-256 · AES-256-GCM · HttpOnly");
  const loginForm = el("form", "announce-admin-form");
  loginForm.autocomplete = "on";
  const userLabel = el("label", "announce-admin-field");
  userLabel.appendChild(el("span", "announce-admin-label", "管理员账号"));
  const userInput = el("input", "announce-admin-input");
  userInput.type = "text";
  userInput.name = "username";
  userInput.autocomplete = "username";
  userInput.required = true;
  userInput.maxLength = 64;
  userLabel.appendChild(userInput);
  loginForm.appendChild(userLabel);

  const passLabel = el("label", "announce-admin-field");
  passLabel.appendChild(el("span", "announce-admin-label", "密码"));
  const passInput = el("input", "announce-admin-input");
  passInput.type = "password";
  passInput.name = "password";
  passInput.autocomplete = "current-password";
  passInput.required = true;
  passInput.maxLength = 128;
  passLabel.appendChild(passInput);
  loginForm.appendChild(passLabel);

  const loginMessage = el("div", "announce-admin-message");
  loginMessage.hidden = true;
  loginForm.appendChild(loginMessage);

  const loginActions = el("div", "announce-admin-actions");
  const loginCancel = el("button", "announce-admin-btn announce-admin-btn-ghost", "取消");
  loginCancel.type = "button";
  const loginSubmit = el("button", "announce-admin-btn announce-admin-btn-primary", "安全登录");
  loginSubmit.type = "submit";
  loginActions.appendChild(loginCancel);
  loginActions.appendChild(loginSubmit);
  loginForm.appendChild(loginActions);

  loginView.appendChild(loginIntro);
  loginView.appendChild(secureBadge);
  loginView.appendChild(loginForm);
  panel.appendChild(loginView);

  // 编辑视图
  const editorView = el("div", "announce-admin-view");
  editorView.hidden = true;
  const editorMeta = el("div", "announce-admin-meta");
  const adminName = el("span", "announce-admin-user");
  const sessionHint = el("span", "announce-admin-session", "会话受设备与 UA 绑定");
  editorMeta.appendChild(adminName);
  editorMeta.appendChild(sessionHint);
  editorView.appendChild(editorMeta);

  const editorForm = el("form", "announce-admin-form");
  const titleLabel = el("label", "announce-admin-field");
  titleLabel.appendChild(el("span", "announce-admin-label", "公告标题"));
  const titleInput = el("input", "announce-admin-input");
  titleInput.type = "text";
  titleInput.maxLength = 80;
  titleInput.required = true;
  titleLabel.appendChild(titleInput);
  editorForm.appendChild(titleLabel);

  const textLabel = el("label", "announce-admin-field");
  textLabel.appendChild(el("span", "announce-admin-label", "公告正文"));
  const textInput = el("textarea", "announce-admin-textarea");
  textInput.rows = 10;
  textInput.maxLength = 6000;
  textInput.required = true;
  textLabel.appendChild(textInput);
  editorForm.appendChild(textLabel);

  const editorMessage = el("div", "announce-admin-message");
  editorMessage.hidden = true;
  editorForm.appendChild(editorMessage);

  const editorActions = el("div", "announce-admin-actions");
  const logoutButton = el("button", "announce-admin-btn announce-admin-btn-ghost", "退出管理员");
  logoutButton.type = "button";
  const editorCancel = el("button", "announce-admin-btn announce-admin-btn-ghost", "关闭");
  editorCancel.type = "button";
  const saveButton = el("button", "announce-admin-btn announce-admin-btn-primary", "保存并立即生效");
  saveButton.type = "submit";
  editorActions.appendChild(logoutButton);
  editorActions.appendChild(editorCancel);
  editorActions.appendChild(saveButton);
  editorForm.appendChild(editorActions);

  editorView.appendChild(editorForm);
  panel.appendChild(editorView);
  overlay.appendChild(panel);

  return {
    overlay, panel, loading, loginView, editorView,
    userInput, passInput, loginMessage, loginSubmit, loginCancel,
    titleInput, textInput, editorMessage, saveButton, logoutButton, editorCancel,
    adminName, closeButton
  };
}

function openAnnouncementAdmin(options) {
  const opts = options || {};
  const screen = document.querySelector(".noname-announcement-screen");
  if (!screen) return null;
  const existing = screen.querySelector(".announce-admin-overlay");
  if (existing) {
    const input = existing.querySelector("input, textarea, button");
    if (input) input.focus();
    return existing;
  }

  const ui = buildOverlay();
  const returnFocus = document.activeElement;
  let closing = false;
  let busy = false;

  function showView(name) {
    ui.loading.hidden = name !== "loading";
    ui.loginView.hidden = name !== "login";
    ui.editorView.hidden = name !== "editor";
    if (name === "login") {
      setTimeout(() => ui.userInput.focus(), 30);
    }
  }

  function close() {
    if (closing) return;
    closing = true;
    document.removeEventListener("keydown", onKeyDown, true);
    ui.overlay.remove();
    if (returnFocus && typeof returnFocus.focus === "function") {
      try { returnFocus.focus(); } catch (e) {}
    }
  }

  function onKeyDown(event) {
    if (event.key === "Escape" && !busy) {
      event.preventDefault();
      close();
    }
  }

  function showLogin(message, kind) {
    activeSession = null;
    ui.passInput.value = "";
    setMessage(ui.loginMessage, message || "", kind || "");
    showView("login");
  }

  function showEditor(session) {
    const user = session && session.user ? String(session.user) : "管理员";
    ui.adminName.textContent = `当前管理员：${user}`;
    ui.titleInput.value = String(opts.title || "公告");
    ui.textInput.value = String(opts.text || "");
    setMessage(ui.editorMessage, "", "");
    showView("editor");
    setTimeout(() => ui.titleInput.focus(), 30);
  }

  ui.overlay.addEventListener("click", (event) => {
    if (event.target === ui.overlay && !busy) close();
  });
  ui.panel.addEventListener("click", (event) => event.stopPropagation());
  ui.closeButton.addEventListener("click", () => { if (!busy) close(); });
  ui.loginCancel.addEventListener("click", () => { if (!busy) close(); });
  ui.editorCancel.addEventListener("click", () => { if (!busy) close(); });

  ui.loginSubmit.addEventListener("click", () => {});
  ui.loginView.querySelector("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const username = ui.userInput.value.trim();
    const password = ui.passInput.value;
    if (!username || !password) {
      setMessage(ui.loginMessage, "请输入管理员账号和密码", "error");
      return;
    }
    busy = true;
    ui.loginSubmit.disabled = true;
    ui.loginSubmit.textContent = "正在加密登录…";
    setMessage(ui.loginMessage, "正在建立加密通道…", "");
    try {
      const session = await loginAdmin(username, password);
      ui.passInput.value = "";
      setMessage(ui.loginMessage, "", "");
      showEditor(session);
    } catch (error) {
      const status = error && error.status;
      const message = error && error.message ? error.message : "登录失败";
      setMessage(ui.loginMessage, status === 429 ? "尝试次数过多，请稍后再试" : message, "error");
      ui.passInput.value = "";
    } finally {
      busy = false;
      ui.loginSubmit.disabled = false;
      ui.loginSubmit.textContent = "安全登录";
    }
  });

  ui.editorView.querySelector("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const title = ui.titleInput.value.trim();
    const text = ui.textInput.value.trim();
    if (!title) {
      setMessage(ui.editorMessage, "公告标题不能为空", "error");
      return;
    }
    if (!text) {
      setMessage(ui.editorMessage, "公告正文不能为空", "error");
      return;
    }
    busy = true;
    ui.saveButton.disabled = true;
    ui.saveButton.textContent = "正在保存…";
    setMessage(ui.editorMessage, "正在写入公告…", "");
    try {
      const saved = await saveAnnouncement(title, text);
      setMessage(ui.editorMessage, "已保存，刷新页面后仍然生效", "success");
      if (typeof opts.onSaved === "function") {
        try { opts.onSaved(saved); } catch (e) {}
      }
    } catch (error) {
      if (error && error.status === 401) {
        showLogin("会话已过期，请重新登录", "error");
      } else {
        setMessage(ui.editorMessage, error && error.message ? error.message : "保存失败", "error");
      }
    } finally {
      busy = false;
      ui.saveButton.disabled = false;
      ui.saveButton.textContent = "保存并立即生效";
    }
  });

  ui.logoutButton.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    ui.logoutButton.disabled = true;
    try {
      await logoutAdmin();
      showLogin("已退出管理员账号", "success");
    } finally {
      busy = false;
      ui.logoutButton.disabled = false;
    }
  });

  document.addEventListener("keydown", onKeyDown, true);
  screen.appendChild(ui.overlay);
  showView("loading");

  getAdminSession().then((session) => {
    if (closing) return;
    if (session) showEditor(session);
    else showLogin("", "");
  }).catch(() => {
    if (!closing) showLogin("无法连接管理员服务，请检查网络后重试", "error");
  });

  return ui.overlay;
}

/* 后续管理员功能可复用同一套服务端会话：window.NonameAdmin.session() 校验身份，
 * window.NonameAdmin.request("/__admin/xxx", options) 调用受保护接口。
 * 浏览器端永远不会拿到管理员令牌；令牌只存在于 HttpOnly Cookie 中。 */
if (typeof window !== "undefined") {
  window.NonameAdmin = Object.freeze({
    session: getAdminSession,
    request: adminRequest,
    openAnnouncement: openAnnouncementAdmin,
  });
}

;try {
  window.__opsOpenAnnouncementAdmin = openAnnouncementAdmin;
  window.__opsAdminSession = getAdminSession;
} catch (e) {}
