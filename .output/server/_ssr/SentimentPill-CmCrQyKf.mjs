import { t as cn } from "./utils-C_uf36nf.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SentimentPill-CmCrQyKf.js
var import_jsx_runtime = require_jsx_runtime();
var MAP = {
	positive: {
		label: "Positive",
		cls: "bg-[#18D8C4]/10 text-[#7CFFCB] border-[#18D8C4]/25",
		dot: "bg-[#18D8C4]"
	},
	neutral: {
		label: "Neutral",
		cls: "bg-white/5 text-muted-foreground border-white/10",
		dot: "bg-[#94A3B8]"
	},
	negative: {
		label: "Negative",
		cls: "bg-[#FF5D73]/10 text-[#FF9CAA] border-[#FF5D73]/25",
		dot: "bg-[#FF5D73]"
	}
};
function SentimentPill({ sentiment, className }) {
	const m = MAP[sentiment];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium", m.cls, className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 w-1.5 rounded-full", m.dot) }), m.label]
	});
}
//#endregion
export { SentimentPill as t };
