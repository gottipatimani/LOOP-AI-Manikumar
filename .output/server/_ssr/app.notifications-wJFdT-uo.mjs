import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as FileText, U as AtSign, c as TriangleAlert, f as Sparkles, o as User } from "../_libs/lucide-react.mjs";
import { t as PageHeader } from "./PageHeader-np7pz2qK.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
import { n as NOTIFICATIONS } from "./loop-dummy-D6hzblgH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.notifications-wJFdT-uo.js
var import_jsx_runtime = require_jsx_runtime();
var ICON = {
	alert: TriangleAlert,
	report: FileText,
	mention: AtSign,
	ai: Sparkles,
	system: User
};
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Notifications",
		subtitle: "What's happening in your workspace.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "text-xs text-muted-foreground hover:text-foreground",
			children: "Mark all as read"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
		className: "divide-y divide-white/5",
		children: NOTIFICATIONS.map((n, i) => {
			const Icon = ICON[n.type];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 px-5 py-4 hover:bg-white/[0.02] transition",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-9 w-9 rounded-2xl flex items-center justify-center ${n.type === "alert" ? "text-[#FF5D73] bg-[#FF5D73]/10" : n.type === "ai" ? "text-pink bg-pink/10" : n.type === "report" ? "text-aqua bg-aqua/10" : "text-foreground bg-white/8"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-medium text-foreground",
							children: n.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-muted-foreground",
							children: n.detail
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: n.time
					})
				]
			}, i);
		})
	})] });
}
//#endregion
export { Page as component };
