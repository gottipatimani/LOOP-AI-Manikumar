import { a as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as registerUser } from "./api-DIMqU7i5.mjs";
import { n as AuthLayout, r as OAuthRow, t as AuthInput } from "./AuthLayout-DNbvn3W5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-1lXNMpqM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const router = useRouter();
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	async function handleSubmit(event) {
		event.preventDefault();
		setLoading(true);
		setError("");
		try {
			await registerUser(name, email, password);
			await router.navigate({ to: "/app" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Registration failed");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		title: "Create your workspace",
		subtitle: "Start turning feedback into decisions in minutes",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Already have an account?",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/login",
				className: "text-aqua hover:brightness-125",
				children: "Log in"
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: handleSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OAuthRow, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-white/10" }),
						" or",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-white/10" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthInput, {
					label: "Full name",
					id: "name",
					placeholder: "Ada Lovelace",
					autoComplete: "name",
					value: name,
					onChange: (event) => setName(event.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthInput, {
					label: "Work email",
					id: "email",
					type: "email",
					placeholder: "you@company.com",
					autoComplete: "email",
					value: email,
					onChange: (event) => setEmail(event.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthInput, {
					label: "Password",
					id: "password",
					type: "password",
					placeholder: "At least 10 characters",
					autoComplete: "new-password",
					value: password,
					onChange: (event) => setPassword(event.target.value)
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-pink",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: loading,
					className: "inline-flex w-full items-center justify-center rounded-xl bg-gradient-aqua px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition disabled:opacity-70",
					children: loading ? "Creating workspace…" : "Create workspace"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground text-center",
					children: "By continuing you agree to LOOP's Terms and Privacy Policy."
				})
			]
		})
	});
}
//#endregion
export { Page as component };
