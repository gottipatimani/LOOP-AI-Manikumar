import { a as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/GlassCard-dp3GnJpc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GlassCard = (0, import_react.forwardRef)(({ className, hover, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("glass rounded-3xl", hover && "glass-hover", className),
	...props
}));
GlassCard.displayName = "GlassCard";
//#endregion
export { GlassCard as t };
