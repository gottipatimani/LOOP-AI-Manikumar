import { a as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as Logo, t as AuroraBackground } from "./AuroraBackground-DC-uT-6U.mjs";
import { f as Outlet, g as Link, l as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as FileText, B as ChartLine, C as MessageSquare, H as Bell, I as Command, L as ChevronsLeft, O as Inbox, R as ChevronDown, T as LayoutDashboard, a as Users, f as Sparkles, g as Settings, t as Zap, v as Search, y as Plus } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-DifeQcSu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		title: "Dashboard",
		url: "/app",
		icon: LayoutDashboard,
		exact: true
	},
	{
		title: "Feedback",
		url: "/app/feedback",
		icon: Inbox,
		badge: 128
	},
	{
		title: "Analytics",
		url: "/app/analytics",
		icon: ChartLine
	},
	{
		title: "Themes",
		url: "/app/themes",
		icon: Sparkles
	},
	{
		title: "Ask LOOP",
		url: "/app/ask",
		icon: MessageSquare,
		ai: true
	},
	{
		title: "Reports",
		url: "/app/reports",
		icon: FileText
	},
	{
		title: "Users",
		url: "/app/users",
		icon: Users
	}
];
var SECONDARY = [{
	title: "Notifications",
	url: "/app/notifications",
	icon: Bell
}, {
	title: "Settings",
	url: "/app/settings",
	icon: Settings
}];
function AppSidebar() {
	const [collapsed, setCollapsed] = (0, import_react.useState)(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isActive = (url, exact) => exact ? pathname === url : pathname === url || pathname.startsWith(url + "/");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: cn("sticky top-0 h-screen flex-shrink-0 transition-[width] duration-300 hidden md:flex flex-col", collapsed ? "w-[76px]" : "w-[248px]"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "m-3 mr-0 flex flex-1 flex-col rounded-3xl glass-strong overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-4 pt-5 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { showText: !collapsed }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setCollapsed((c) => !c),
						className: "rounded-lg p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground transition",
						"aria-label": "Toggle sidebar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: cn("h-4 w-4 transition-transform", collapsed && "rotate-180") })
					})]
				}),
				!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-3 pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "w-full flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-muted-foreground hover:bg-white/10 transition",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 text-left",
								children: "Search…"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "font-mono text-[10px] bg-white/10 px-1.5 py-0.5 rounded",
								children: "⌘K"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex-1 overflow-y-auto scrollbar-thin px-3 py-2 space-y-0.5",
					children: [NAV.map((item) => {
						const active = isActive(item.url, "exact" in item ? item.exact : false);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.url,
							className: cn("group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition relative", active ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"),
							children: [
								active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full bg-gradient-aqua shadow-[0_0_12px_var(--aqua)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
									className: cn("h-[18px] w-[18px] flex-shrink-0", active && "text-aqua", "ai" in item && item.ai && "text-pink"),
									strokeWidth: active ? 2.4 : 2
								}),
								!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1 truncate",
										children: item.title
									}),
									"badge" in item && item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-mono bg-white/10 text-foreground px-1.5 py-0.5 rounded-md",
										children: item.badge
									}),
									"ai" in item && item.ai && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-medium bg-pink/15 text-pink px-1.5 py-0.5 rounded-md tracking-wider",
										children: "AI"
									})
								] })
							]
						}, item.url);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-4 mt-2 border-t border-white/5 space-y-0.5",
						children: [!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground/70",
							children: "Account"
						}), SECONDARY.map((item) => {
							const active = isActive(item.url);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.url,
								className: cn("group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition", active ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
									className: cn("h-[18px] w-[18px]", active && "text-aqua"),
									strokeWidth: active ? 2.4 : 2
								}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
							}, item.url);
						})]
					})]
				}),
				!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(29,233,255,0.10),rgba(255,79,216,0.08))] p-4 relative overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-8 -right-8 h-24 w-24 rounded-full bg-aqua/20 blur-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs font-medium text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 text-aqua" }), "Upgrade to Pro"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[11px] text-muted-foreground leading-relaxed",
									children: "Unlimited AI queries, advanced themes and unlimited seats."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "mt-3 w-full rounded-lg bg-gradient-aqua px-2.5 py-1.5 text-[11px] font-semibold text-[#070B14] hover:brightness-110 transition inline-flex items-center justify-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" }), " Upgrade"]
								})
							]
						})]
					})
				})
			]
		})
	});
}
function TopBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-3 z-30 mx-3 mb-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-2xl px-4 py-2.5 flex items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:flex items-center gap-2 text-sm text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/5 transition",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-5 w-5 rounded-md bg-gradient-aqua text-[#070B14] text-[10px] font-bold flex items-center justify-center",
								children: "A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground font-medium",
								children: "Acme Inc."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 max-w-xl mx-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 hover:bg-white/10 transition",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								placeholder: "Search feedback, themes, users…",
								className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none",
								"aria-label": "Search"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("kbd", {
								className: "hidden sm:inline-flex items-center gap-0.5 font-mono text-[10px] text-muted-foreground bg-white/10 px-1.5 py-0.5 rounded",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command, { className: "h-2.5 w-2.5" }), "K"]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/app/notifications",
						className: "relative rounded-xl p-2 text-muted-foreground hover:text-foreground hover:bg-white/5 transition",
						"aria-label": "Notifications",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-pink animate-pulse-glow" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/app/profile",
						className: "flex items-center gap-2 rounded-xl pl-2 pr-3 py-1 hover:bg-white/5 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-7 w-7 rounded-full bg-gradient-to-br from-aqua to-pink p-[1.5px]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full w-full rounded-full bg-[#0C1220] flex items-center justify-center text-[10px] font-semibold text-foreground",
								children: "LN"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:block leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-foreground",
								children: "Lena Novak"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-muted-foreground",
								children: "Admin"
							})]
						})]
					})]
				})
			]
		})
	});
}
function AppShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex w-full text-foreground relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuroraBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0 flex flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1 px-4 md:px-8 pb-16",
					children
				})]
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
//#endregion
export { SplitComponent as component };
