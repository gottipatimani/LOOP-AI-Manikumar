import { a as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as loginUser } from "./api-DIMqU7i5.mjs";
import { n as AuthLayout, r as OAuthRow, t as AuthInput } from "./AuthLayout-DNbvn3W5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-B9keSZrK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const router = useRouter();
	const [email, setEmail] = (0, import_react.useState)("demo@loop.app");
	const [password, setPassword] = (0, import_react.useState)("Password123!");
	const [error, setError] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	async function handleSubmit(event) {
		event.preventDefault();
		setLoading(true);
		setError("");
		try {
			await loginUser(email, password);
			await router.navigate({ to: "/app" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Login failed");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		title: "Welcome back",
		subtitle: "Log in to your LOOP workspace",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Don't have an account?",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/signup",
				className: "text-aqua hover:brightness-125",
				children: "Sign up"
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
					placeholder: "••••••••",
					autoComplete: "current-password",
					value: password,
					onChange: (event) => setPassword(event.target.value)
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-pink",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "rounded bg-white/5 border-white/10"
							}),
							" ",
							"Remember me"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/forgot-password",
						className: "text-aqua hover:brightness-125",
						children: "Forgot password?"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: loading,
					className: "inline-flex w-full items-center justify-center rounded-xl bg-gradient-aqua px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition disabled:opacity-70",
					children: loading ? "Signing in…" : "Log in"
				})
			]
		})
	});
}
//#endregion
export { Page as component };
