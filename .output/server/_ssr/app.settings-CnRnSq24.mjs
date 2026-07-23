import { a as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { D as KeyRound, F as Copy, H as Bell, P as CreditCard, S as Paintbrush, V as Building2, h as ShieldAlert, j as Eye, s as UserRound, u as Trash2 } from "../_libs/lucide-react.mjs";
import { t as PageHeader } from "./PageHeader-np7pz2qK.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.settings-CnRnSq24.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		id: "workspace",
		label: "Workspace",
		icon: Building2
	},
	{
		id: "profile",
		label: "Profile",
		icon: UserRound
	},
	{
		id: "security",
		label: "Security",
		icon: KeyRound
	},
	{
		id: "appearance",
		label: "Appearance",
		icon: Paintbrush
	},
	{
		id: "notifications",
		label: "Notifications",
		icon: Bell
	},
	{
		id: "billing",
		label: "Billing",
		icon: CreditCard
	},
	{
		id: "api",
		label: "API Keys",
		icon: Eye
	},
	{
		id: "danger",
		label: "Danger zone",
		icon: ShieldAlert
	}
];
function SettingsPage() {
	const [tab, setTab] = (0, import_react.useState)("workspace");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Settings",
		subtitle: "Manage your workspace, security, appearance and integrations."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[240px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
			className: "p-2 h-max",
			children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setTab(t.id),
				className: cn("w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition", tab === t.id ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground", t.id === "danger" && "text-[#FF5D73] hover:text-[#FF5D73]"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, { className: "h-4 w-4" }),
					" ",
					t.label
				]
			}, t.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				tab === "workspace" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Workspace details",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Workspace name",
							defaultValue: "Acme Inc."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Workspace URL",
							defaultValue: "acme",
							suffix: ".loop.io"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Support email",
							defaultValue: "support@acme.com"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Integrations",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrationRow, {
							name: "Slack",
							desc: "Post new negative feedback and mentions",
							connected: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrationRow, {
							name: "Linear",
							desc: "Turn feedback into Linear issues"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrationRow, {
							name: "Jira",
							desc: "Sync themes to Jira epics"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrationRow, {
							name: "Zapier",
							desc: "Trigger any workflow from LOOP",
							connected: true
						})
					]
				})] }),
				tab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Profile",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full name",
							defaultValue: "Lena Novak"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email",
							defaultValue: "lena@acme.com"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Role",
							defaultValue: "Head of Product"
						})
					]
				}),
				tab === "security" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Password",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "New password",
						type: "password",
						defaultValue: ""
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Confirm",
						type: "password",
						defaultValue: ""
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Two-factor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Enable 2FA with authenticator app",
						defaultOn: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Require SSO for @acme.com",
						defaultOn: true
					})]
				})] }),
				tab === "appearance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Appearance",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-3",
							children: [
								{
									n: "Aurora",
									g: "linear-gradient(135deg,#1DE9FF,#FF4FD8)"
								},
								{
									n: "Nebula",
									g: "linear-gradient(135deg,#7CFFCB,#1DE9FF)"
								},
								{
									n: "Solar",
									g: "linear-gradient(135deg,#FFC857,#FF4FD8)"
								}
							].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: cn("rounded-2xl p-4 border transition", i === 0 ? "border-aqua ring-glow-aqua" : "border-white/10 hover:bg-white/5"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-16 rounded-xl",
									style: { background: t.g }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 text-xs text-foreground font-medium",
									children: t.n
								})]
							}, t.n))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, { label: "Reduce motion" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, { label: "Compact density" })
					]
				}),
				tab === "notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Notifications",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Weekly Voice of Customer email",
							defaultOn: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Real-time alerts for negative spikes",
							defaultOn: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Mentions in comments",
							defaultOn: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, { label: "Product updates from LOOP" })
					]
				}),
				tab === "billing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Plan",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Current plan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 font-display text-xl font-semibold text-foreground",
								children: "Growth"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "$79 × 12 seats · Renews Jan 4, 2026"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14]",
							children: "Manage plan"
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Payment method",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-12 rounded-lg bg-gradient-aqua" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-foreground",
								children: "Visa •••• 4242"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Expires 08 / 27"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "text-xs text-muted-foreground hover:text-foreground",
							children: "Update"
						})]
					})
				})] }),
				tab === "api" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "API keys",
					children: [[{
						name: "Production",
						key: "loop_live_sk_1a2b•••••••••••••eF9d"
					}, {
						name: "Development",
						key: "loop_test_sk_9x8y•••••••••••••kQ2m"
					}].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-foreground",
							children: k.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-mono text-muted-foreground mt-0.5",
							children: k.key
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "rounded-lg p-2 hover:bg-white/5 text-muted-foreground",
								"aria-label": "Copy",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "rounded-lg p-2 hover:bg-white/5 text-muted-foreground",
								"aria-label": "Revoke",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})]
						})]
					}, k.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-foreground hover:bg-white/10 transition",
						children: "+ Generate new key"
					})]
				}),
				tab === "danger" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Danger zone",
					tone: "danger",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-[#FF5D73]/30 bg-[#FF5D73]/5 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-foreground",
							children: "Delete workspace"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-0.5",
							children: "This action is permanent and cannot be undone."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-xl bg-[#FF5D73] px-3 py-2 text-xs font-semibold text-white hover:brightness-110 transition",
							children: "Delete workspace"
						})]
					})
				})
			]
		})]
	})] });
}
function Panel({ title, children, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
		className: "p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: cn("font-display text-lg font-semibold mb-4", tone === "danger" ? "text-[#FF5D73]" : "text-foreground"),
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children
		})]
	});
}
function Field({ label, defaultValue = "", type = "text", suffix }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "text-xs text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-1.5 flex items-stretch rounded-xl bg-white/5 border border-white/10 overflow-hidden focus-within:border-aqua/50 transition",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			defaultValue,
			type,
			className: "flex-1 bg-transparent px-3.5 py-2.5 text-sm text-foreground focus:outline-none"
		}), suffix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "px-3 py-2.5 text-xs text-muted-foreground border-l border-white/10 bg-white/[0.02]",
			children: suffix
		})]
	})] });
}
function Toggle({ label, defaultOn }) {
	const [on, setOn] = (0, import_react.useState)(!!defaultOn);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between py-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setOn(!on),
			className: cn("relative h-6 w-11 rounded-full transition", on ? "bg-gradient-aqua" : "bg-white/10"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", on ? "translate-x-5" : "translate-x-0.5") })
		})]
	});
}
function IntegrationRow({ name, desc, connected }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-9 w-9 rounded-xl bg-gradient-aqua flex items-center justify-center text-[10px] font-bold text-[#070B14]",
				children: name[0]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm text-foreground",
				children: name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted-foreground",
				children: desc
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: cn("rounded-xl px-3 py-1.5 text-xs font-semibold transition", connected ? "border border-white/10 bg-white/5 text-foreground hover:bg-white/10" : "bg-gradient-aqua text-[#070B14] hover:brightness-110"),
			children: connected ? "Connected" : "Connect"
		})]
	});
}
//#endregion
export { SettingsPage as component };
