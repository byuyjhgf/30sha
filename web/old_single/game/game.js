(() => {
  if (location.protocol.startsWith("file")) {
    alert("\u60A8\u4F7F\u7528\u7684\u6D4F\u89C8\u5668\u6216\u5BA2\u6237\u7AEF\u6B63\u5728\u4F7F\u7528\u4E0D\u53D7\u652F\u6301\u7684file\u534F\u8BAE\u8FD0\u884C\u65E0\u540D\u6740\n\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u6216\u5BA2\u6237\u7AEF\u662F\u5426\u9700\u8981\u66F4\u65B0");
    return;
  }
  for (const link of document.head.querySelectorAll("link")) {
    if (link.href.includes("app/color.css")) {
      link.remove();
      break;
    }
  }
  if (typeof window.cordovaLoadTimeout != "undefined") {
    clearTimeout(window.cordovaLoadTimeout);
    delete window.cordovaLoadTimeout;
  }
  const im = document.createElement("script");
  im.type = "importmap";
  im.textContent = `{
  "imports": {
    "noname": "/noname.js",
    "vue": "/node_modules/.pnpm/vue@3.5.28/node_modules/vue/dist/vue.esm-browser.js",
    "pinyin-pro": "/node_modules/.pnpm/pinyin-pro@3.28.0/node_modules/pinyin-pro/dist/index.js",
    "dedent": "/node_modules/.pnpm/dedent@1.7.1/node_modules/dedent/dist/dedent.js"
  }
}`;
  document.currentScript.after(im);
  const jit = document.createElement("script");
  jit.type = "module";
  jit.textContent = `(async function () {
		const scope = new URL("./", location.href).toString();
		// if (import.meta.env.DEV) {
		// 	if ("serviceWorker" in navigator) {
		// 		let registrations = await navigator.serviceWorker.getRegistrations();
		// 		await registrations.find(registration => registration?.active?.scriptURL == \`\${scope}service-worker.js\`)?.unregister();
		// 	}
		// 	return;
		// }

		const globalText = {
			SERVICE_WORKER_NOT_SUPPORT: ["\u65E0\u6CD5\u542F\u7528\u5373\u65F6\u7F16\u8BD1\u529F\u80FD", "\u60A8\u4F7F\u7528\u7684\u5BA2\u6237\u7AEF\u6216\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u542F\u7528serviceWorker"].join("\\n"),
			SERVICE_WORKER_LOAD_FAILED: ["\u65E0\u6CD5\u542F\u7528\u5373\u65F6\u7F16\u8BD1\u529F\u80FD", "serviceWorker\u52A0\u8F7D\u5931\u8D25"].join("\\n"),
		};

		if (!("serviceWorker" in navigator)) {
			alert(globalText.SERVICE_WORKER_NOT_SUPPORT);
			return;
		}

		// \u521D\u6B21\u52A0\u8F7Dworker\uFF0C\u9700\u8981\u91CD\u65B0\u542F\u52A8\u4E00\u6B21
		if (sessionStorage.getItem("isJITReloaded") !== "true") {
			let registrations = await navigator.serviceWorker.getRegistrations();
			const __legacyReg = registrations.find(registration => registration && registration.active && registration.active.scriptURL == \`\${scope}service-worker.js\`); if (__legacyReg) await __legacyReg.unregister();
			sessionStorage.setItem("isJITReloaded", "true");
			window.location.reload();
			return;
		}

		try {
			await navigator.serviceWorker.register(\`\${scope}service-worker.js\`, {
				type: "module",
				updateViaCache: "all",
				scope,
			});
			// \u63A5\u6536\u6D88\u606F
			navigator.serviceWorker.addEventListener("message", e => {
				if (e.data && e.data.type === "reload") {
					window.location.reload();
				}
			});
			// \u53D1\u9001\u6D88\u606F
			// navigator.serviceWorker.controller?.postMessage({ action: "reload" });
			// await registration.update().catch(e => console.error("worker update\u5931\u8D25", e));
			if (sessionStorage.getItem("canUseTs") !== "true") {
				const path = "/jit-test.ts";
				console.log((await import(/* @vite-ignore */ path)).text);
				sessionStorage.setItem("canUseTs", "true");
			}
		} catch (e) {
			if (sessionStorage.getItem("canUseTs") === "false") {
				console.log("serviceWorker\u52A0\u8F7D\u5931\u8D25: ", e);
				// alert(globalText.SERVICE_WORKER_LOAD_FAILED);
			} else {
				sessionStorage.setItem("canUseTs", "false");
				window.location.reload();
			}
		}
	})();`;
  document.head.appendChild(jit);
  const script = document.createElement("script");
  script.type = "module";
  script.src = "/noname/entry.js";
  document.head.appendChild(script);
})();
