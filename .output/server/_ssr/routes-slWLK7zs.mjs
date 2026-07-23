import { t as motion } from "../_libs/framer-motion.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as Logo, t as AuroraBackground } from "./AuroraBackground-DC-uT-6U.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as ChartLine, C as MessageSquare, E as Layers, G as ArrowRight, b as Play, d as Star, f as Sparkles, i as WandSparkles, m as ShieldCheck, r as Workflow, t as Zap, z as Check } from "../_libs/lucide-react.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-slWLK7zs.js
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	{
		label: "Product",
		href: "#features"
	},
	{
		label: "How it works",
		href: "#how"
	},
	{
		label: "Pricing",
		href: "#pricing"
	},
	{
		label: "FAQ",
		href: "#faq"
	}
];
function MarketingNav() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.header, {
		initial: {
			y: -20,
			opacity: 0
		},
		animate: {
			y: 0,
			opacity: 1
		},
		transition: { duration: .5 },
		className: "fixed top-4 inset-x-0 z-50 flex justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "glass rounded-full pl-4 pr-2 py-2 flex items-center gap-6 w-full max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:flex items-center gap-1 flex-1 justify-center",
					children: LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						className: "px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition rounded-full hover:bg-white/5",
						children: l.label
					}, l.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 ml-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "hidden sm:inline-flex px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition rounded-full",
						children: "Log in"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signup",
						className: "inline-flex items-center gap-1 rounded-full bg-gradient-aqua px-4 py-1.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition shadow-[0_0_25px_rgba(29,233,255,0.25)]",
						children: "Get started"
					})]
				})
			]
		})
	});
}
function MarketingFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-white/5 mt-32 pt-16 pb-10 px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl grid gap-10 md:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed",
						children: "LOOP is the AI customer feedback intelligence platform for product teams that ship what customers actually want."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-[#00E676] animate-pulse-glow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: "All systems operational"
						})]
					})
				]
			}), [
				{
					title: "Product",
					links: [
						"Features",
						"Ask LOOP",
						"Integrations",
						"Changelog",
						"Roadmap"
					]
				},
				{
					title: "Company",
					links: [
						"About",
						"Customers",
						"Careers",
						"Blog",
						"Press"
					]
				},
				{
					title: "Resources",
					links: [
						"Docs",
						"API",
						"Security",
						"Status",
						"Contact"
					]
				}
			].map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs uppercase tracking-widest text-foreground/80 font-semibold",
				children: col.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-2",
				children: col.links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					className: "text-sm text-muted-foreground hover:text-foreground transition",
					children: l
				}) }, l))
			})] }, col.title))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" LOOP Labs, Inc. All rights reserved."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#",
						className: "hover:text-foreground",
						children: "Privacy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#",
						className: "hover:text-foreground",
						children: "Terms"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "hover:text-foreground",
						children: "Log in"
					})
				]
			})]
		})]
	});
}
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuroraBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketingNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardPreview, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AIDemo, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQ, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketingFooter, {})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative pt-40 pb-20 px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 10
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: .6 },
				className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-aqua" }),
					"Introducing LOOP 2.0 — AI themes, in real time",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .7,
					delay: .05
				},
				className: "mx-auto mt-6 max-w-4xl font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.03]",
				children: [
					"Every piece of feedback,",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-aurora",
						children: "turned into a decision."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .7,
					delay: .15
				},
				className: "mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed",
				children: "LOOP is the AI customer feedback intelligence platform for product teams that ship what customers actually want. Themes, sentiment, and answers — instantly."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .7,
					delay: .25
				},
				className: "mt-8 flex flex-wrap items-center justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/signup",
					className: "group inline-flex items-center gap-2 rounded-2xl bg-gradient-aqua px-5 py-3 text-sm font-semibold text-[#070B14] shadow-[0_10px_40px_rgba(29,233,255,0.35)] hover:brightness-110 transition",
					children: [
						"Start free trial",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition group-hover:translate-x-0.5" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-foreground hover:bg-white/10 transition backdrop-blur-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 text-aqua" }), " Watch 2‑min demo"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-aqua" }), " Free 14‑day trial"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-aqua" }), " No credit card"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-aqua" }), " SOC2 ready"]
					})
				]
			})
		]
	});
}
function LogoStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center text-xs uppercase tracking-widest text-muted-foreground",
			children: "Trusted by product teams at"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70",
			children: [
				"Northwind",
				"Vertex",
				"Helio",
				"Kepler",
				"Aster",
				"Loom.io",
				"Origin"
			].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-lg text-muted-foreground/80",
				children: l
			}, l))
		})]
	});
}
function DashboardPreview() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative mx-auto mt-20 max-w-6xl px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 30
			},
			whileInView: {
				opacity: 1,
				y: 0
			},
			viewport: {
				once: true,
				margin: "-100px"
			},
			transition: { duration: .7 },
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-x-10 -top-10 h-64 rounded-full bg-aqua/20 blur-[100px]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass rounded-[28px] p-3 relative",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[22px] bg-[#0A1120] border border-white/5 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-white/5 px-4 py-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-[#FF5D73]/70" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-[#FFC857]/70" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-[#00E676]/70" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] font-mono text-muted-foreground",
									children: "app.loop.io/dashboard"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-14" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-12 gap-3 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-span-3 hidden md:block glass rounded-2xl p-4 space-y-2",
								children: [
									"Dashboard",
									"Feedback",
									"Analytics",
									"Themes",
									"Ask LOOP"
								].map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `text-xs px-2 py-1.5 rounded-lg ${i === 0 ? "bg-white/8 text-foreground" : "text-muted-foreground"}`,
									children: n
								}, n))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-12 md:col-span-9 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-3",
										children: [
											{
												l: "Feedback",
												v: "12,481",
												d: "+18%"
											},
											{
												l: "Positive",
												v: "62%",
												d: "+4%"
											},
											{
												l: "AI themes",
												v: "127",
												d: "+12"
											}
										].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "glass rounded-2xl p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-muted-foreground",
												children: k.l
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1 flex items-baseline gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-xl font-semibold text-foreground",
													children: k.v
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-[#00E676]",
													children: k.d
												})]
											})]
										}, k.l))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "glass rounded-2xl p-4 h-48 relative overflow-hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground",
											children: "Feedback volume"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 400 120",
											className: "mt-2 w-full h-32",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
													id: "g",
													x1: "0",
													x2: "0",
													y1: "0",
													y2: "1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
														offset: "0%",
														stopColor: "#1DE9FF",
														stopOpacity: "0.5"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
														offset: "100%",
														stopColor: "#1DE9FF",
														stopOpacity: "0"
													})]
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M0,90 C40,80 60,50 100,55 C140,60 160,30 200,40 C240,50 260,20 300,25 C340,30 370,15 400,10 L400,120 L0,120 Z",
													fill: "url(#g)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M0,90 C40,80 60,50 100,55 C140,60 160,30 200,40 C240,50 260,20 300,25 C340,30 370,15 400,10",
													fill: "none",
													stroke: "#1DE9FF",
													strokeWidth: "2"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "glass rounded-2xl p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-muted-foreground",
													children: "Top theme"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 text-sm text-foreground",
													children: "Onboarding friction"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-[68%] bg-gradient-aqua rounded-full" })
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "glass rounded-2xl p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-muted-foreground",
													children: "Ask LOOP"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 text-sm text-foreground",
													children: "\"Why did NPS drop in Nov?\""
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2 flex items-center gap-1 text-[10px] text-pink",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), " Answered in 1.2s"]
												})
											]
										})]
									})
								]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						x: -20
					},
					whileInView: {
						opacity: 1,
						x: 0
					},
					viewport: { once: true },
					transition: { delay: .3 },
					className: "hidden lg:block absolute -left-14 top-1/2 -translate-y-1/2 w-56",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						className: "p-4 animate-float",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-6 w-6 rounded-full bg-gradient-ai flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-[#070B14]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground font-medium",
								children: "AI Insight"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[11px] text-muted-foreground leading-relaxed",
							children: [
								"Negative feedback for",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-pink",
									children: "iOS crashes"
								}),
								" is up 240% this week."
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						x: 20
					},
					whileInView: {
						opacity: 1,
						x: 0
					},
					viewport: { once: true },
					transition: { delay: .5 },
					className: "hidden lg:block absolute -right-16 top-24 w-60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						className: "p-4 animate-float [animation-delay:-2s]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase tracking-widest text-muted-foreground",
								children: "Sentiment"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-3xl font-display font-semibold text-gradient-aqua",
									children: "62%"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-[#00E676] mb-1",
									children: "+4.1%"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex gap-0.5",
								children: [
									10,
									14,
									9,
									18,
									13,
									20,
									17,
									22,
									19,
									24
								].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-2 rounded-sm bg-aqua/60",
									style: { height: h + "px" }
								}, i))
							})
						]
					})
				})
			]
		})
	});
}
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "features",
		className: "mx-auto max-w-6xl px-6 mt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			tag: "Platform",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"An operating system for",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient-aqua",
					children: "customer intelligence"
				})
			] }),
			subtitle: "Six primitives that turn thousands of unstructured signals into a single, decision-ready surface."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: [
				{
					icon: Layers,
					title: "AI Themes",
					desc: "Automatically cluster feedback into evolving themes with confidence scores.",
					tint: "aqua"
				},
				{
					icon: MessageSquare,
					title: "Ask LOOP",
					desc: "A ChatGPT-like assistant that answers questions about your customers, with sources.",
					tint: "pink"
				},
				{
					icon: ChartLine,
					title: "Sentiment analytics",
					desc: "Track sentiment across channels, cohorts and features — in real time.",
					tint: "aqua"
				},
				{
					icon: Workflow,
					title: "Every channel",
					desc: "Reviews, in-app, email, Slack, X and surveys — one unified inbox.",
					tint: "aqua"
				},
				{
					icon: ShieldCheck,
					title: "Enterprise ready",
					desc: "SOC2, SSO, granular roles, audit logs, EU data residency.",
					tint: "aqua"
				},
				{
					icon: WandSparkles,
					title: "Voice of Customer",
					desc: "One-click executive-grade reports your team will actually read.",
					tint: "pink"
				}
			].map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 20
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: { delay: i * .05 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					hover: true,
					className: "p-6 h-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-11 w-11 rounded-2xl flex items-center justify-center ${f.tint === "pink" ? "bg-gradient-ai" : "bg-gradient-aqua"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, {
								className: "h-5 w-5 text-[#070B14]",
								strokeWidth: 2.2
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-lg font-semibold text-foreground",
							children: f.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground leading-relaxed",
							children: f.desc
						})
					]
				})
			}, f.title))
		})]
	});
}
function AIDemo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-6xl px-6 mt-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-8 lg:grid-cols-2 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				align: "left",
				tag: "Ask LOOP",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Talk to",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-aurora",
						children: "every customer"
					}),
					" at once"
				] }),
				subtitle: "A conversational surface trained on your entire feedback graph. Cited answers, confidence scores, and follow-ups."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-3",
				children: [
					"Ask complex, ad-hoc questions in plain English",
					"Every answer is sourced to real feedback items",
					"Save chats as living reports for your team"
				].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start gap-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-aqua mt-0.5" }),
						" ",
						t
					]
				}, t))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				className: "p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[10px] uppercase tracking-widest text-muted-foreground",
					children: "Chat with LOOP"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2 text-sm text-foreground",
								children: "What's driving negative feedback for mobile users in December?"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-7 w-7 shrink-0 rounded-full bg-gradient-ai flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-[#070B14]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-[85%] rounded-2xl rounded-bl-md bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-foreground",
								children: [
									"Three themes are driving the spike:",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
										className: "mt-1.5 space-y-1 text-muted-foreground list-decimal list-inside text-[13px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground",
													children: "iOS analytics tab crashes"
												}),
												" ",
												"— 14 mentions"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground",
													children: "Slow load after 3.4 release"
												}),
												" ",
												"— 9 mentions"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground",
													children: "Push notifications duplicated"
												}),
												" ",
												"— 6 mentions"
											] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-center gap-2 text-[10px] text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 rounded-full bg-pink/15 text-pink px-1.5 py-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-2.5 w-2.5" }), " 96% confidence"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sources: 29 feedback items" })]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1.5 items-center pl-9 text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-aqua animate-blink" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:150ms]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:300ms]" })
							]
						})
					]
				})]
			})]
		})
	});
}
function HowItWorks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "how",
		className: "mx-auto max-w-6xl px-6 mt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			tag: "How it works",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"From ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient-aqua",
					children: "chaos"
				}),
				" to clarity in a day"
			] }),
			subtitle: "Onboarding is minutes, not months. LOOP fits into whatever stack you already have."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 md:grid-cols-3",
			children: [
				{
					n: "01",
					t: "Connect every channel",
					d: "Import from reviews, in-app, email, Slack, X and surveys in minutes."
				},
				{
					n: "02",
					t: "AI understands it",
					d: "Themes, sentiment, entities and priority — enriched automatically."
				},
				{
					n: "03",
					t: "Decide with confidence",
					d: "Dashboards, reports and Ask LOOP make it obvious what to ship next."
				}
			].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: true,
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs text-aqua",
						children: s.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 font-display text-lg font-semibold text-foreground",
						children: s.t
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground leading-relaxed",
						children: s.d
					})
				]
			}, s.n))
		})]
	});
}
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-6 mt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			tag: "Loved by teams",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"The product intelligence layer",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient-aurora",
					children: "modern teams"
				}),
				" pick"
			] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 md:grid-cols-3",
			children: [
				{
					q: "LOOP is the first feedback tool my product team actually opens every morning. It replaced 4 tools.",
					a: "Sarah Kim",
					r: "Head of Product, Vertex"
				},
				{
					q: "The AI themes surface is uncanny. We found a churn driver in week one that had been hiding in reviews for months.",
					a: "Diego Rossi",
					r: "VP Research, Northwind"
				},
				{
					q: "Ask LOOP is what execs demo to the board. Beautiful, fast, and shockingly accurate.",
					a: "Marcus Cole",
					r: "CEO, Kepler"
				}
			].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: true,
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-0.5 text-aqua",
						children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
							className: "h-3.5 w-3.5",
							fill: "currentColor"
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-foreground leading-relaxed",
						children: [
							"\"",
							t.q,
							"\""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-medium text-foreground",
							children: t.a
						}), t.r]
					})
				]
			}, t.a))
		})]
	});
}
function Pricing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "pricing",
		className: "mx-auto max-w-6xl px-6 mt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			tag: "Pricing",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Simple, ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient-aqua",
					children: "predictable"
				}),
				" ",
				"pricing"
			] }),
			subtitle: "Start free. Upgrade when the AI is doing the work of your first analyst."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 md:grid-cols-3",
			children: [
				{
					name: "Starter",
					price: "$0",
					per: "for small teams",
					features: [
						"1,000 feedback items",
						"3 seats",
						"Basic themes",
						"Community support"
					]
				},
				{
					name: "Growth",
					price: "$79",
					per: "per user / mo",
					featured: true,
					features: [
						"Unlimited feedback",
						"AI themes & Ask LOOP",
						"Slack, Linear, Jira",
						"Priority support"
					]
				},
				{
					name: "Enterprise",
					price: "Custom",
					per: "for scale-ups",
					features: [
						"SSO / SAML",
						"Audit logs",
						"EU residency",
						"Solution engineer"
					]
				}
			].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: true,
				className: `p-6 relative ${t.featured ? "ring-glow-aqua" : ""}`,
				children: [
					t.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute -top-3 left-6 rounded-full bg-gradient-aqua px-3 py-1 text-[10px] font-semibold text-[#070B14] tracking-wider",
						children: "MOST POPULAR"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-medium text-foreground",
						children: t.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-baseline gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-4xl font-semibold text-foreground",
							children: t.price
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: t.per
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-2 text-sm",
						children: t.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2 text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-aqua" }),
								" ",
								f
							]
						}, f))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signup",
						className: `mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${t.featured ? "bg-gradient-aqua text-[#070B14] hover:brightness-110" : "border border-white/10 bg-white/5 text-foreground hover:bg-white/10"}`,
						children: "Get started"
					})
				]
			}, t.name))
		})]
	});
}
function FAQ() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "faq",
		className: "mx-auto max-w-3xl px-6 mt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			tag: "FAQ",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Questions, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-gradient-aqua",
				children: "answered"
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 space-y-3",
			children: [
				{
					q: "How does LOOP handle sensitive data?",
					a: "All data is encrypted at rest and in transit. We're SOC2 Type II ready with optional EU residency."
				},
				{
					q: "Which channels do you support?",
					a: "Reviews (App Store, Play Store, G2, Capterra), in-app widgets, email, Slack, X, surveys, and custom webhooks."
				},
				{
					q: "Can I try it for free?",
					a: "Yes — the Starter plan is free forever, and every paid plan includes a 14-day trial."
				},
				{
					q: "How accurate is the AI?",
					a: "Our themes and sentiment models are fine-tuned per workspace and typically reach 94%+ agreement with human raters."
				}
			].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "group glass rounded-2xl px-5 py-4 open:ring-glow-aqua transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "cursor-pointer list-none flex items-center justify-between text-sm font-medium text-foreground",
					children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground group-open:rotate-45 transition",
						children: "+"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground leading-relaxed",
					children: f.a
				})]
			}, f.q))
		})]
	});
}
function CTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-5xl px-6 mt-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-[32px] p-12 text-center glass",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-[radial-gradient(600px_200px_at_50%_50%,rgba(29,233,255,0.18),transparent)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-16 -left-16 h-40 w-40 rounded-full bg-aqua/20 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-pink/20 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-4xl md:text-5xl font-semibold tracking-tight",
					children: [
						"Ship what your customers",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-aurora",
							children: "actually want"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 mx-auto max-w-xl text-muted-foreground",
					children: "Join hundreds of product teams using LOOP to turn feedback into their edge."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/signup",
						className: "inline-flex items-center gap-2 rounded-2xl bg-gradient-aqua px-6 py-3 text-sm font-semibold text-[#070B14] shadow-[0_10px_40px_rgba(29,233,255,0.35)] hover:brightness-110 transition",
						children: ["Start free trial ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-foreground hover:bg-white/10 transition",
						children: "Talk to sales"
					})]
				})
			]
		})
	});
}
function SectionHead({ tag, title, subtitle, align = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: align === "center" ? "text-center" : "text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground ${align === "center" ? "" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3 w-3 text-aqua" }),
					" ",
					tag
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: `mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight ${align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl"}`,
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-4 text-muted-foreground ${align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"}`,
				children: subtitle
			})
		]
	});
}
//#endregion
export { Landing as component };
