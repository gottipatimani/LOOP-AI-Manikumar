import { t as cn } from "./utils-C_uf36nf.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AuroraBackground-DC-uT-6U.js
var import_jsx_runtime = require_jsx_runtime();
function Logo({ className, showText = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-center gap-2.5", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-8 w-8 rounded-xl bg-gradient-aqua ring-glow-aqua flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-4 w-4 text-[#070B14]",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						strokeLinecap: "round",
						d: "M4 12a8 8 0 1 0 8-8"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "12",
						cy: "12",
						r: "2.4",
						fill: "currentColor",
						stroke: "none"
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-pink shadow-[0_0_10px_var(--pink)]" })]
		}), showText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-lg font-semibold tracking-tight text-foreground",
			children: "LOOP"
		})]
	});
}
function AuroraBackground() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#1DE9FF]/15 blur-[120px] animate-float" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#FF4FD8]/10 blur-[140px] animate-float [animation-delay:-3s]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-[#00D4FF]/10 blur-[110px] animate-float [animation-delay:-1.5s]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_-100px,rgba(29,233,255,0.06),transparent)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "absolute inset-0 h-full w-full opacity-[0.025]",
				xmlns: "http://www.w3.org/2000/svg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
					id: "grid",
					width: "40",
					height: "40",
					patternUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 40 0 L 0 0 0 40",
						fill: "none",
						stroke: "white",
						strokeWidth: "1"
					})
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "100%",
					height: "100%",
					fill: "url(#grid)"
				})]
			})
		]
	});
}
//#endregion
export { Logo as n, AuroraBackground as t };
