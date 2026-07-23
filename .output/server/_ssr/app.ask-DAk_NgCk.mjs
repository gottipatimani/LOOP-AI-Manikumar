import { a as __toESM } from "../_runtime.mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as FileText, C as MessageSquare, G as ArrowRight, _ as Send, f as Sparkles, y as Plus } from "../_libs/lucide-react.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.ask-DAk_NgCk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SUGGESTIONS = [
	"What's driving negative feedback this week?",
	"Summarize churn signals from the last 30 days",
	"Which theme is growing fastest in Q4?",
	"Show me all mobile crash reports"
];
var HISTORY = [
	"Why did NPS drop in November?",
	"Top requests from enterprise plan",
	"Mobile crash themes this week",
	"Onboarding friction summary",
	"Positive drivers in December"
];
function AskComp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ask, {});
}
function Ask() {
	const [input, setInput] = (0, import_react.useState)("");
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [typing, setTyping] = (0, import_react.useState)(false);
	const bottomRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, typing]);
	const send = (text) => {
		if (!text.trim()) return;
		const userMsg = {
			id: crypto.randomUUID(),
			role: "user",
			content: text
		};
		setMessages((m) => [...m, userMsg]);
		setInput("");
		setTyping(true);
		setTimeout(() => {
			setMessages((m) => [...m, {
				id: crypto.randomUUID(),
				role: "ai",
				content: `Based on ${29 + Math.floor(Math.random() * 40)} recent feedback items, three themes stand out:\n\n1. **iOS analytics crashes** — 14 mentions, up 240% this week.\n2. **Slack integration requests** — recurring across email + Twitter.\n3. **Positive reception of AI Themes** — 62% positive sentiment.\n\nI'd recommend prioritizing the iOS bug and drafting a Slack integration plan.`,
				sources: 29,
				confidence: 94
			}]);
			setTyping(false);
		}, 1200);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[260px_1fr] h-[calc(100vh-140px)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
			className: "p-4 hidden lg:flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setMessages([]),
					className: "w-full inline-flex items-center gap-2 rounded-xl bg-gradient-ai px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " New chat"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 text-[10px] uppercase tracking-widest text-muted-foreground",
					children: "Recent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mt-2 space-y-0.5 overflow-y-auto scrollbar-thin flex-1",
					children: HISTORY.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: `w-full text-left rounded-xl px-3 py-2 text-xs transition ${i === 0 ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3 w-3 inline mr-2 opacity-70" }),
							" ",
							h
						]
					}, h))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass rounded-3xl flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-white/8 px-6 py-4 flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-9 w-9 rounded-2xl bg-gradient-ai flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[#070B14]" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-semibold text-foreground",
							children: "Ask LOOP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: "Trained on your entire feedback graph · Answers with sources"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-auto text-[10px] font-medium bg-pink/15 text-pink px-2 py-0.5 rounded-md tracking-wider",
							children: "GPT-LOOP v2"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto scrollbar-thin px-6 py-6",
					children: messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl mx-auto text-center py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto h-14 w-14 rounded-3xl bg-gradient-ai flex items-center justify-center animate-pulse-glow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6 text-[#070B14]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 font-display text-2xl font-semibold text-foreground",
								children: "What would you like to know?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Ask any question about your customers, themes or feedback."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid gap-2 sm:grid-cols-2",
								children: SUGGESTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => send(s),
									className: "text-left rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition group",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 text-sm text-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 text-aqua mt-0.5 group-hover:translate-x-0.5 transition" }),
											" ",
											s
										]
									})
								}, s))
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl mx-auto space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 8
								},
								animate: {
									opacity: 1,
									y: 0
								},
								children: m.role === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-2.5 text-sm text-foreground",
										children: m.content
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-8 w-8 shrink-0 rounded-full bg-gradient-ai flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[#070B14]" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "max-w-[85%] rounded-2xl rounded-bl-md bg-white/5 border border-white/10 px-4 py-3 text-sm text-foreground whitespace-pre-wrap leading-relaxed",
										children: [m.content, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex items-center gap-2 text-[10px] text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 rounded-full bg-pink/15 text-pink px-1.5 py-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-2.5 w-2.5" }),
													" ",
													m.confidence,
													"% confidence"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-2.5 w-2.5" }),
													" ",
													m.sources,
													" ",
													"sources"
												]
											})]
										})]
									})]
								})
							}, m.id)) }),
							typing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-8 w-8 shrink-0 rounded-full bg-gradient-ai flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[#070B14]" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl rounded-bl-md bg-white/5 border border-white/10 px-4 py-3 text-sm flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-aqua animate-blink" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:150ms]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:300ms]" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						send(input);
					},
					className: "border-t border-white/8 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl mx-auto flex items-center gap-2 rounded-2xl bg-white/5 border border-white/10 pl-4 pr-2 py-2 focus-within:border-aqua/50 focus-within:shadow-[0_0_0_4px_rgba(29,233,255,0.10)] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: input,
							onChange: (e) => setInput(e.target.value),
							placeholder: "Ask LOOP anything about your customers…",
							className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none py-1",
							"aria-label": "Ask LOOP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition inline-flex items-center gap-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-3xl mx-auto mt-2 text-[10px] text-muted-foreground text-center",
						children: "LOOP can make mistakes. Verify critical decisions against source feedback."
					})]
				})
			]
		})]
	});
}
//#endregion
export { Ask as component, AskComp as default };
