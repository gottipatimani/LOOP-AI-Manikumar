import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as AuthLayout, t as AuthInput } from "./AuthLayout-DNbvn3W5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/forgot-password-DjPt5sHX.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		title: "Reset your password",
		subtitle: "We'll email you a secure link to reset it",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/login",
			className: "text-aqua hover:brightness-125",
			children: "Back to log in"
		}) }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: (e) => e.preventDefault(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthInput, {
				label: "Work email",
				id: "email",
				type: "email",
				placeholder: "you@company.com"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "inline-flex w-full items-center justify-center rounded-xl bg-gradient-aqua px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition",
				children: "Send reset link"
			})]
		})
	});
}
//#endregion
export { Page as component };
