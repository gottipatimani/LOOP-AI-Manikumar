import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as FileText, C as MessageSquare, G as ArrowRight, O as Inbox, a as Users, c as TriangleAlert, f as Sparkles, l as TrendingUp, p as Smile, t as Zap, y as Plus } from "../_libs/lucide-react.mjs";
import { t as PageHeader } from "./PageHeader-np7pz2qK.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
import { t as StatCard } from "./StatCard-RlkIbcAm.mjs";
import { a as YAxis, c as Area, d as Pie, f as Cell, m as ResponsiveContainer, n as PieChart, o as XAxis, p as Tooltip, t as AreaChart, u as CartesianGrid } from "../_libs/recharts+[...].mjs";
import { t as SentimentPill } from "./SentimentPill-CmCrQyKf.mjs";
import { r as getDashboardData } from "./api-DIMqU7i5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.index-CBNnj4CW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const [dashboard, setDashboard] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		async function load() {
			try {
				const data = await getDashboardData();
				setDashboard(data);
			} catch {
				setDashboard(null);
			}
		}
		load();
	}, []);
	const trendData = dashboard?.trend ?? [];
	const sentimentSplit = (0, import_react.useMemo)(() => {
		if (!dashboard) return [];
		const total = dashboard.total || 1;
		return [
			{
				name: "Positive",
				value: Math.round(dashboard.positive / total * 100),
				color: "#18D8C4"
			},
			{
				name: "Neutral",
				value: Math.round(dashboard.neutral / total * 100),
				color: "#94A3B8"
			},
			{
				name: "Negative",
				value: Math.round(dashboard.negative / total * 100),
				color: "#FF5D73"
			}
		];
	}, [dashboard]);
	const themeBars = (0, import_react.useMemo)(() => {
		if (!dashboard?.feedback) return [];
		const counts = dashboard.feedback.reduce((acc, item) => {
			acc[item.theme] = (acc[item.theme] || 0) + 1;
			return acc;
		}, {});
		return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([theme, mentions]) => ({
			theme,
			mentions,
			growth: 4 + Number(mentions)
		}));
	}, [dashboard]);
	const recentFeedback = dashboard?.feedback ?? [];
	const insights = dashboard?.insights ?? [];
	if (!dashboard) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-sm text-muted-foreground",
		children: "Loading dashboard data…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Good morning, Lena 👋",
			subtitle: "Here's what's happening across your customer feedback today.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-foreground hover:bg-white/10 transition",
				children: "Last 30 days"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/app/ask",
				className: "inline-flex items-center gap-1.5 rounded-xl bg-gradient-ai px-3.5 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Ask LOOP"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: Inbox,
					label: "Total feedback",
					value: String(dashboard.total),
					delta: 18
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: Smile,
					label: "Positive sentiment",
					value: String(Math.round(dashboard.positive / Math.max(dashboard.total, 1) * 100)),
					suffix: "%",
					delta: 4,
					accent: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: Sparkles,
					label: "AI insights",
					value: String(insights.length),
					delta: 12,
					accent: "pink"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: Users,
					label: "Survey feedback",
					value: String(dashboard.survey),
					delta: -3,
					accent: "warning"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 12
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { delay: .05 },
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					className: "p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: "Feedback volume"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Last 30 days"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1 text-[10px]",
							children: [
								"Volume",
								"Positive",
								"Negative"
							].map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-1 px-2 py-1 rounded-md ${i === 0 ? "bg-aqua/15 text-aqua" : "text-muted-foreground"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-aqua" : i === 1 ? "bg-[#18D8C4]" : "bg-[#FF5D73]"}` }), l]
							}, l))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
								data: trendData,
								margin: {
									top: 10,
									right: 10,
									left: -20,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "gv",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "#1DE9FF",
											stopOpacity: .5
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "#1DE9FF",
											stopOpacity: 0
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										stroke: "rgba(255,255,255,0.05)",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "date",
										stroke: "#64748B",
										fontSize: 10,
										tickLine: false,
										axisLine: false,
										interval: 4
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "#64748B",
										fontSize: 10,
										tickLine: false,
										axisLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										background: "rgba(12,18,32,0.95)",
										border: "1px solid rgba(255,255,255,0.1)",
										borderRadius: 12,
										fontSize: 12
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "volume",
										stroke: "#1DE9FF",
										strokeWidth: 2,
										fill: "url(#gv)"
									})
								]
							})
						})
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 12
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { delay: .1 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					className: "p-6 h-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: "Sentiment split"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Last 30 days"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-52 mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: sentimentSplit,
									innerRadius: 55,
									outerRadius: 80,
									dataKey: "value",
									stroke: "none",
									children: sentimentSplit.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: e.color }, e.name))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									background: "rgba(12,18,32,0.95)",
									border: "1px solid rgba(255,255,255,0.1)",
									borderRadius: 12,
									fontSize: 12
								} })] })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5 mt-2",
							children: sentimentSplit.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2 w-2 rounded-full",
										style: { background: s.color }
									}), s.name]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-foreground font-medium",
									children: [s.value, "%"]
								})]
							}, s.name))
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-6 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-semibold text-foreground",
						children: "Top themes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "What customers are talking about"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/app/themes",
						className: "text-xs text-aqua hover:brightness-125 inline-flex items-center gap-1",
						children: ["See all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: themeBars.map((t) => {
						const max = Math.max(...themeBars.map((x) => x.mentions));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: t.theme
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									t.mentions,
									" mentions",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: t.growth >= 0 ? "text-[#00E676]" : "text-[#FF5D73]",
										children: [
											t.growth >= 0 ? "+" : "",
											t.growth,
											"%"
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-white/5 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								className: "h-full bg-gradient-aqua rounded-full",
								initial: { width: 0 },
								animate: { width: `${t.mentions / max * 100}%` },
								transition: { duration: .7 }
							})
						})] }, t.theme);
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-8 w-8 rounded-xl bg-gradient-ai flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[#070B14]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-semibold text-foreground",
						children: "AI Insights"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-muted-foreground",
						children: "Updated 2 minutes ago"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: insights.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-white/8 bg-white/[0.02] p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [n.severity === "high" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-[#FF5D73] mt-0.5" }) : n.severity === "positive" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4 text-[#00E676] mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 text-aqua mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-medium text-foreground",
								children: n.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground leading-relaxed",
								children: n.detail
							})] })]
						})
					}, n.title))
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-6 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-semibold text-foreground",
						children: "Recent feedback"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/app/feedback",
						className: "text-xs text-aqua hover:brightness-125 inline-flex items-center gap-1",
						children: ["Inbox ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-white/5",
					children: recentFeedback.slice(0, 5).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 flex items-start gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-8 w-8 rounded-full bg-gradient-to-br from-aqua/40 to-pink/40 flex items-center justify-center text-[10px] font-semibold text-foreground shrink-0",
								children: f.customer.split(" ").map((x) => x[0]).slice(0, 2).join("")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-foreground",
											children: f.customer
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: f.handle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: ["· ", f.channel]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-foreground/90 line-clamp-1",
									children: f.message
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentPill, { sentiment: f.sentiment })
						]
					}, f.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-semibold text-foreground",
					children: "Quick actions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2",
					children: [
						{
							i: Plus,
							l: "Add feedback",
							to: "/app/feedback"
						},
						{
							i: MessageSquare,
							l: "Ask a question",
							to: "/app/ask"
						},
						{
							i: FileText,
							l: "Generate VoC report",
							to: "/app/reports"
						},
						{
							i: Users,
							l: "Invite teammates",
							to: "/app/users"
						}
					].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: q.to,
						className: "flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground hover:bg-white/10 transition group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(q.i, { className: "h-4 w-4 text-aqua" }),
								" ",
								q.l
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-aqua group-hover:translate-x-0.5 transition" })]
					}, q.l))
				})]
			})]
		})
	] });
}
//#endregion
export { Dashboard as component };
