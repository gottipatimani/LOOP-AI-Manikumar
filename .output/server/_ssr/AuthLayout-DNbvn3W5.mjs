import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as Logo, t as AuroraBackground } from "./AuroraBackground-DC-uT-6U.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AuthLayout-DNbvn3W5.js
var import_jsx_runtime = require_jsx_runtime();
function AuthLayout({ title, subtitle, children, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen relative flex items-center justify-center px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuroraBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-6 left-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-3xl p-8 sm:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-semibold tracking-tight text-foreground",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground",
							children: subtitle
						})]
					}), children]
				}), footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 text-center text-sm text-muted-foreground",
					children: footer
				})]
			})
		]
	});
}
function AuthInput({ label, id, type = "text", placeholder, autoComplete, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-xs font-medium text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			type,
			placeholder,
			autoComplete,
			value,
			onChange,
			className: "w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-aqua/50 focus:bg-white/10 focus:shadow-[0_0_0_4px_rgba(29,233,255,0.10)] transition"
		})]
	});
}
function OAuthRow() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-2",
		children: ["Google", "GitHub"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground hover:bg-white/10 transition inline-flex items-center justify-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-4 w-4 rounded-sm bg-gradient-aqua" }), p]
		}, p))
	});
}
//#endregion
export { AuthLayout as n, OAuthRow as r, AuthInput as t };
