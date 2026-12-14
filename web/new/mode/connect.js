import { lib, game, ui, get, ai, _status } from "../noname.js";
export const type = "mode";

/* [ops] 仅进入联机模式时加载管理员强制通道；单机不加载，避免影响单机菜单。 */
(function loadOpsAdminModule() {
	if (typeof window === "undefined" || window.__opsAdminScriptRequested) return;
	window.__opsAdminScriptRequested = true;
	try {
		var script = document.createElement("script");
		script.src = "/__online-admin.js?v=20261214-v21-hotfix10-diag-1";
		script.async = true;
		script.onerror = function () {
			try { console.warn("[ops] 管理员强制通道加载失败"); } catch (e) {}
		};
		(document.head || document.documentElement).appendChild(script);
	} catch (e) {}
})();

/* [ops] 联机账号门禁：进入联机大厅前必须有有效玩家账号。 */
var ACCOUNT_API = "/__account";
var accountGateState = null;

function cleanPlayerName(value) {
	return String(value == null ? "" : value)
		.replace(/[<>&"']/g, "")
		.replace(/\s+/g, " ")
		.trim()
		.slice(0, 12);
}

function applyPlayerAccount(user) {
	var name = cleanPlayerName(user && (user.nickname || user.username));
	if (!name) name = "玩家";
	try { lib.config.connect_nickname = name; } catch (e) {}
	try { game.saveConfig("connect_nickname", name); } catch (e) {}
	try { game.saveConfig("connect_nickname", name, "connect"); } catch (e) {}
	try {
		window.__OPS_PLAYER_NAME = name;
		window.__OPS_PLAYER_ACCOUNT = user && user.username ? String(user.username) : "";
	} catch (e) {}
}

/* 使用 XMLHttpRequest 而不是 fetch，兼容旧版 Android WebView / 老 Chrome。
   body 为 null 时发 GET，否则发 JSON POST。 */
function accountRequest(path, body, callback) {
	var xhr;
	var finished = false;
	var watchdog = null;
	function finish(error, data) {
		if (finished) return;
		finished = true;
		if (watchdog) {
			clearTimeout(watchdog);
			watchdog = null;
		}
		if (typeof callback === "function") callback(error, data);
	}
	try {
		xhr = new XMLHttpRequest();
		xhr.open(body ? "POST" : "GET", ACCOUNT_API + path, true);
		xhr.withCredentials = true;
		xhr.timeout = 15000;
		xhr.setRequestHeader("Accept", "application/json");
		if (body) xhr.setRequestHeader("Content-Type", "application/json");
		xhr.onreadystatechange = function () {
			if (xhr.readyState !== 4) return;
			var json = {};
			try { json = JSON.parse(xhr.responseText || "{}"); } catch (e) { json = {}; }
			if (xhr.status >= 200 && xhr.status < 300 && json && json.ok) {
				finish(null, json.data || {});
				return;
			}
			finish(new Error((json && json.error) || "账号服务请求失败"));
		};
		xhr.onerror = function () { finish(new Error("网络连接失败")); };
		xhr.ontimeout = function () { finish(new Error("账号服务超时")); };
		watchdog = setTimeout(function () { finish(new Error("账号服务超时")); }, 15000);
		xhr.send(body ? JSON.stringify(body) : null);
	} catch (e) {
		finish(e || new Error("账号服务请求失败"));
	}
}

function showAccountGate(done) {
	window.__nonameAccountGateActive = true;
	clearTimeout(window.resetGameTimeout);
	if (accountGateState && accountGateState.mask) {
		accountGateState.done = done;
		try { accountGateState.mask.querySelector("input").focus(); } catch (e) {}
		return;
	}

	var mask = document.createElement("div");
	mask.className = "ops-account-mask";
	mask.innerHTML =
		'<div class="ops-account-panel" role="dialog" aria-modal="true" aria-labelledby="opsAccountTitle">' +
			'<div class="ops-account-head">' +
				'<div class="ops-account-title" id="opsAccountTitle">进入联机大厅</div>' +
				'<div class="ops-account-sub">请先登录玩家账号。房间内将显示账号昵称，账号用于联机身份和战绩。</div>' +
			'</div>' +
			'<div class="ops-account-tabs" role="tablist">' +
				'<button type="button" class="ops-account-tab active" data-account-tab="login" role="tab">登录</button>' +
				'<button type="button" class="ops-account-tab" data-account-tab="register" role="tab">注册</button>' +
			'</div>' +
			'<form class="ops-account-form" data-account-form="login">' +
				'<label class="ops-account-field"><span>账号</span><input class="ops-account-input" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" placeholder="请输入账号" required></label>' +
				'<label class="ops-account-field"><span>密码</span><input class="ops-account-input" name="password" type="password" autocomplete="current-password" maxlength="64" placeholder="没有密码可留空"></label>' +
				'<button class="ops-account-submit" type="submit">登录并进入</button>' +
			'</form>' +
			'<form class="ops-account-form" data-account-form="register" hidden>' +
				'<label class="ops-account-field"><span>账号（2–24 位）</span><input class="ops-account-input" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" placeholder="中文、字母、数字、下划线" required></label>' +
				'<label class="ops-account-field"><span>游戏昵称（1–12 位）</span><input class="ops-account-input" name="nickname" type="text" autocomplete="nickname" maxlength="12" placeholder="房间内显示的名字" required></label>' +
				'<label class="ops-account-field"><span>密码（可留空）</span><input class="ops-account-input" name="password" type="password" autocomplete="new-password" maxlength="64" placeholder="设置密码可防止他人登录"></label>' +
				'<button class="ops-account-submit" type="submit">注册并进入</button>' +
			'</form>' +
			'<div class="ops-account-msg" role="status"></div>' +
			'<div class="ops-account-foot">登录状态保存在本机，30 天内有效。换号请在启动器账号面板退出。</div>' +
		'</div>';
	document.body.appendChild(mask);

	var forms = {
		login: mask.querySelector('[data-account-form="login"]'),
		register: mask.querySelector('[data-account-form="register"]'),
	};
	var tabs = mask.querySelectorAll("[data-account-tab]");
	var msg = mask.querySelector(".ops-account-msg");

	function setTab(name) {
		name = name === "register" ? "register" : "login";
		for (var i = 0; i < tabs.length; i++) {
			tabs[i].classList.toggle("active", tabs[i].getAttribute("data-account-tab") === name);
		}
		Object.keys(forms).forEach(function (key) { forms[key].hidden = key !== name; });
		msg.textContent = "";
		var input = forms[name].querySelector("input");
		setTimeout(function () { try { input.focus(); } catch (e) {} }, 30);
	}

	for (var t = 0; t < tabs.length; t++) {
		(function (tab) {
			tab.addEventListener("click", function () { setTab(tab.getAttribute("data-account-tab")); });
		})(tabs[t]);
	}

	function finish(user) {
		applyPlayerAccount(user);
		var callback = accountGateState && accountGateState.done;
		accountGateState = null;
		window.__nonameAccountGateActive = false;
		mask.remove();
		if (typeof callback === "function") callback();
	}

	function submit(kind, form) {
		var username = String(form.username.value || "").trim();
		var password = String(form.password.value || "");
		var nickname = kind === "register" ? String(form.nickname.value || "").trim() : "";
		if (!username) { msg.textContent = "请输入账号"; form.username.focus(); return; }
		if (kind === "register" && !nickname) { msg.textContent = "请输入游戏昵称"; form.nickname.focus(); return; }
		var button = form.querySelector(".ops-account-submit");
		button.disabled = true;
		msg.textContent = kind === "register" ? "正在注册…" : "正在登录…";
		accountRequest(kind === "register" ? "/register" : "/login", {
			username: username,
			password: password,
			nickname: nickname,
		}, function (error, data) {
			if (error || !data || !data.user) {
				button.disabled = false;
				msg.textContent = error && error.message ? error.message : "账号服务返回异常";
				return;
			}
			finish(data.user);
		});
	}

	forms.login.addEventListener("submit", function (event) { event.preventDefault(); submit("login", forms.login); });
	forms.register.addEventListener("submit", function (event) { event.preventDefault(); submit("register", forms.register); });

	accountGateState = { mask: mask, done: done, finish: finish };
	setTab("login");
}

function ensureAccount(done, textnode) {
	if (textnode) textnode.textContent = "正在验证玩家账号...";
	var finished = false;
	var gateTimer = null;
	var wrappedDone = function () {
		if (finished) return;
		finished = true;
		done();
	};
	function showGate() {
		if (finished) return;
		if (accountGateState) {
			accountGateState.done = wrappedDone;
			return;
		}
		showAccountGate(wrappedDone);
	}
	/* 旧版 Android WebView 的 XHR 可能长时间不回调；先显示登录/注册面板，
	   不让页面停在“正在验证玩家账号...”。 */
	gateTimer = setTimeout(showGate, 800);
	accountRequest("/me", null, function (error, data) {
		if (gateTimer) {
			clearTimeout(gateTimer);
			gateTimer = null;
		}
		if (finished) return;
		if (!error && data && data.user) {
			if (accountGateState && accountGateState.finish) {
				accountGateState.finish(data.user);
			} else {
				applyPlayerAccount(data.user);
				wrappedDone();
			}
			return;
		}
		if (accountGateState) {
			var msg = accountGateState.mask.querySelector(".ops-account-msg");
			if (msg && !msg.textContent) {
				msg.textContent = error ? "账号验证失败，请登录或注册" : "请登录或注册";
			}
			return;
		}
		showGate();
	});
}

/* 无名杀的 StepCompiler 会用 eval 重新编译模式代码，模块顶层函数不在
   编译作用域里；把账号入口挂到 window 上，供编译后的 connect 调用。 */
window.__opsEnsureAccount = ensureAccount;

/**
 * @type { () => importModeConfig }
 */
export default () => {
	return {
		name: "connect",
		start() {
			ui.create.menu(true);

			/* [ops] 联机大厅固定绑定到同源的 /ws，不再显示地址输入页。 */
			var hallURL = lib.hallURL;
			if (!hallURL) {
				hallURL = (location.protocol === "https:" ? "wss" : "ws") + "://" + location.host + "/ws";
			}

			var nodeState = { created: false, textnode: null };

			var createNode = function () {
				if (nodeState.created) {
					return;
				}

				nodeState.created = true;
				var textnode = ui.create.div("", "正在进入联机大厅...");
				nodeState.textnode = textnode;
				textnode.style.width = "400px";
				textnode.style.height = "30px";
				textnode.style.lineHeight = "30px";
				textnode.style.fontFamily = "xinwei";
				textnode.style.fontSize = "28px";
				textnode.style.padding = "10px";
				textnode.style.left = "calc(50% - 200px)";
				textnode.style.top = "calc(50% - 20px)";
				textnode.style.textAlign = "center";
				textnode.style.whiteSpace = "nowrap";
				textnode.style.cursor = "pointer";
				ui.window.appendChild(textnode);

				var openHall = function () {
					if (nodeState.textnode) {
						nodeState.textnode.textContent = "正在进入联机大厅...";
						nodeState.textnode.onclick = null;
					}
					game.requireSandboxOn(hallURL);
					game.saveConfig("last_ip", hallURL);
					game.connect(hallURL, function (success) {
						if (success) {
							var info = lib.config.reconnect_info;
							if (info && info[0] == _status.ip) {
								game.onlineID = info[1];
								if (typeof (game.roomId = info[2]) == "string") {
									game.roomIdServer = true;
								}
							}
							if (nodeState.textnode) {
								nodeState.textnode.remove();
								nodeState.textnode = null;
							}
							return;
						}
						if (nodeState.textnode) {
							nodeState.textnode.textContent = "连接大厅失败，点击重试";
							nodeState.textnode.onclick = connect;
						}
					});
				};

				var connect = function (e) {
					if (e) {
						e.preventDefault();
					}
					if (nodeState.textnode) {
						nodeState.textnode.textContent = "正在验证玩家账号...";
						nodeState.textnode.onclick = null;
					}
					var ensure = window.__opsEnsureAccount;
					if (typeof ensure === "function") {
						ensure(openHall, nodeState.textnode);
					} else {
						nodeState.textnode.textContent = "账号模块加载失败，请刷新重试";
					}
				};

				connect();
				lib.init.onfree();
			};

			if (!game.onlineKey) {
				game.onlineKey = localStorage.getItem(lib.configprefix + "key");
				if (!game.onlineKey) {
					game.onlineKey = get.id();
					localStorage.setItem(lib.configprefix + "key", game.onlineKey);
				}
			}

			_status.connectDenied = function () {
				if (nodeState.textnode) {
					nodeState.textnode.textContent = "联机被拒绝，请确认账号后重试";
					nodeState.textnode.onclick = function () {
						if (nodeState.textnode) {
							nodeState.textnode.remove();
							nodeState.textnode = null;
						}
						nodeState.created = false;
						createNode();
					};
				}
			};

			createNode();
			setTimeout(lib.init.onfree, 1000);
		},
	};
};
