import { i as WebPlugin } from "./index-7y-3B_uc.js";
// node_modules/@capawesome/capacitor-in-app-browser/dist/esm/web.js
var InAppBrowserWeb = class InAppBrowserWeb extends WebPlugin {
	async clearCache() {
		throw this.unimplemented("Not implemented on web.");
	}
	async clearCookies() {
		throw this.unimplemented("Not implemented on web.");
	}
	async close() {
		throw this.unimplemented("Not implemented on web.");
	}
	async executeScript() {
		throw this.unimplemented("Not implemented on web.");
	}
	async getCookies() {
		throw this.unimplemented("Not implemented on web.");
	}
	async openInExternalBrowser(options) {
		if (!options.url) throw new Error(InAppBrowserWeb.errorUrlMissing);
		window.open(options.url, "_blank");
	}
	async openInSystemBrowser() {
		throw this.unimplemented("Not implemented on web.");
	}
	async openInWebView() {
		throw this.unimplemented("Not implemented on web.");
	}
	async postMessage() {
		throw this.unimplemented("Not implemented on web.");
	}
	async show() {
		throw this.unimplemented("Not implemented on web.");
	}
};
InAppBrowserWeb.errorUrlMissing = "url must be provided.";
export { InAppBrowserWeb };
