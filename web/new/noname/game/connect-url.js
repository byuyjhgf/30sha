function normalizeConnectAddress(input, useWss = false) {
  const text = String(input !== null && input !== void 0 ? input : "").normalize("NFKC").replace(/\s+/g, "");
  if (!text) {
    return null;
  }
  let href;
  const scheme = /^([a-zA-Z][a-zA-Z0-9+.-]*):\/\//.exec(text);
  if (scheme) {
    const name = scheme[1].toLowerCase();
    const rest = text.slice(scheme[0].length);
    if (name === "http") {
      href = `ws://${rest}`;
    } else if (name === "https") {
      href = `wss://${rest}`;
    } else if (name === "ws" || name === "wss") {
      href = `${name}://${rest}`;
    } else {
      return null;
    }
  } else {
    href = `${useWss ? "wss" : "ws"}://${text}`;
  }
  let url;
  try {
    url = new URL(href);
  } catch (_unused) {
    return null;
  }
  if (url.protocol !== "ws:" && url.protocol !== "wss:") {
    return null;
  }
  if (!url.hostname) {
    return null;
  }
  if (!url.port) {var _text$split$pop;
    const hostPart = (_text$split$pop = text.split("://").pop()) !== null && _text$split$pop !== void 0 ? _text$split$pop : "";
    const hasPort = /:\d+(?:[/?#]|$)/.test(hostPart);
    if (!hasPort && !scheme && url.pathname === "/") {
      url.port = "8080";
    }
  }
  return url;
}
export {
  normalizeConnectAddress };