import { t as motion } from "../_libs/framer-motion.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { K as ArrowDownRight, W as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StatCard-RlkIbcAm.js
var import_jsx_runtime = require_jsx_runtime();
function StatCard({ label, value, delta, icon: Icon, accent = "aqua", suffix }) {
	const up = (delta ?? 0) >= 0;
	const accentBg = accent === "pink" ? "bg-gradient-ai" : accent === "success" ? "bg-[linear-gradient(135deg,#00E676,#18D8C4)]" : accent === "warning" ? "bg-[linear-gradient(135deg,#FFC857,#FF7A59)]" : "bg-gradient-aqua";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 12
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: { duration: .4 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
			hover: true,
			className: "p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `h-11 w-11 rounded-2xl ${accentBg} flex items-center justify-center shadow-lg`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "h-5 w-5 text-[#070B14]",
						strokeWidth: 2.4
					})
				}), delta !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${up ? "bg-[#00E676]/10 text-[#00E676]" : "bg-[#FF5D73]/10 text-[#FF5D73]"}`,
					children: [
						up ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, { className: "h-3 w-3" }),
						Math.abs(delta),
						"%"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-3xl font-semibold font-display tracking-tight text-foreground",
					children: [value, suffix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-lg text-muted-foreground ml-1",
						children: suffix
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 text-sm text-muted-foreground",
					children: label
				})]
			})]
		})
	});
}
//#endregion
export { StatCard as t };
