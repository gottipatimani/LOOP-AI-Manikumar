import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./PageHeader-np7pz2qK.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
import { c as updateProfile, n as getCurrentUser } from "./api-DIMqU7i5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.profile-C3raD2TE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Profile() {
	const router = useRouter();
	const [user, setUser] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		timezone: "UTC",
		language: "English",
		team: "Product",
		bio: ""
	});
	(0, import_react.useEffect)(() => {
		async function loadUser() {
			try {
				const data = await getCurrentUser();
				setUser(data.user);
				setForm({
					name: data.user.name || "",
					timezone: data.user.timezone || "UTC",
					language: data.user.language || "English",
					team: data.user.team || "Product",
					bio: data.user.bio || ""
				});
			} catch {
				router.navigate({ to: "/login" });
			} finally {
				setLoading(false);
			}
		}
		loadUser();
	}, [router]);
	async function handleSave() {
		setSaving(true);
		try {
			await updateProfile(form);
			const refreshed = await getCurrentUser();
			setUser(refreshed.user);
		} finally {
			setSaving(false);
		}
	}
	if (loading || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-sm text-muted-foreground",
		children: "Loading your profile…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Your profile",
		subtitle: "How your teammates see you across LOOP."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[320px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
			className: "p-6 text-center relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-16 -left-16 h-40 w-40 rounded-full bg-aqua/25 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-pink/25 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								scale: .9,
								opacity: 0
							},
							animate: {
								scale: 1,
								opacity: 1
							},
							className: "mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-aqua to-pink p-[3px]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full w-full rounded-full bg-[#0C1220] flex items-center justify-center font-display text-2xl font-semibold text-foreground",
								children: "LN"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-lg font-semibold text-foreground",
							children: user.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								user.role,
								" · ",
								user.team
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 grid grid-cols-3 gap-2 text-center",
							children: [
								{
									l: "Reports",
									v: 24
								},
								{
									l: "Themes",
									v: 41
								},
								{
									l: "Actions",
									v: 312
								}
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-white/10 bg-white/[0.03] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-lg font-semibold text-foreground",
									children: s.v
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-muted-foreground",
									children: s.l
								})]
							}, s.l))
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-semibold text-foreground mb-4",
						children: "About"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Full name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.name,
								onChange: (event) => setForm((current) => ({
									...current,
									name: event.target.value
								})),
								className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-foreground mt-1",
								children: user.email
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Team"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.team,
								onChange: (event) => setForm((current) => ({
									...current,
									team: event.target.value
								})),
								className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Time zone"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.timezone,
								onChange: (event) => setForm((current) => ({
									...current,
									timezone: event.target.value
								})),
								className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Language"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.language,
								onChange: (event) => setForm((current) => ({
									...current,
									language: event.target.value
								})),
								className: "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Joined"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-foreground mt-1",
								children: new Date(user.joinedAt || Date.now()).toLocaleDateString()
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Bio"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: form.bio,
									onChange: (event) => setForm((current) => ({
										...current,
										bio: event.target.value
									})),
									className: "mt-1 min-h-24 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleSave,
						disabled: saving,
						className: "mt-4 rounded-xl bg-gradient-aqua px-4 py-2 text-sm font-semibold text-[#070B14]",
						children: saving ? "Saving…" : "Save profile"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-semibold text-foreground mb-4",
					children: "Activity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: [
						{
							d: "Today",
							e: "Generated Voice of Customer report"
						},
						{
							d: "Yesterday",
							e: "Marked 14 items as actioned"
						},
						{
							d: "Dec 10",
							e: "Invited 2 new members"
						},
						{
							d: "Dec 09",
							e: "Created 'Mobile crashes' theme"
						}
					].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_var(--aqua)]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-foreground",
								children: a.e
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "ml-auto text-xs text-muted-foreground",
								children: a.d
							})
						]
					}, a.e))
				})]
			})]
		})]
	})] });
}
//#endregion
export { Profile as component };
