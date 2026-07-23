import { a as __toESM } from "../_runtime.mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { N as Download, R as ChevronDown, k as Funnel, n as X, v as Search, y as Plus } from "../_libs/lucide-react.mjs";
import { t as PageHeader } from "./PageHeader-np7pz2qK.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
import { t as SentimentPill } from "./SentimentPill-CmCrQyKf.mjs";
import { i as getFeedbackData, s as updateFeedbackStatus, t as addFeedback } from "./api-DIMqU7i5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.feedback-n5s1pvoN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FeedbackPage() {
	const [items, setItems] = (0, import_react.useState)([]);
	const [q, setQ] = (0, import_react.useState)("");
	const [channel, setChannel] = (0, import_react.useState)("all");
	const [sentiment, setSentiment] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [showComposer, setShowComposer] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)({
		customer: "",
		handle: "",
		theme: "",
		channel: "app",
		message: ""
	});
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		async function load() {
			try {
				const data = await getFeedbackData();
				setItems(data);
			} catch {
				setItems([]);
			}
		}
		load();
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		return items.filter((f) => (channel === "all" || f.channel === channel) && (sentiment === "all" || f.sentiment === sentiment) && (q === "" || (f.message + f.customer + f.theme).toLowerCase().includes(q.toLowerCase())));
	}, [
		items,
		q,
		channel,
		sentiment
	]);
	async function handleSubmit(event) {
		event.preventDefault();
		setSubmitting(true);
		try {
			const created = await addFeedback(draft);
			setItems((current) => [{
				id: created.id,
				...draft,
				sentiment: created.sentiment,
				score: created.score,
				status: "new"
			}, ...current]);
			setDraft({
				customer: "",
				handle: "",
				theme: "",
				channel: "app",
				message: ""
			});
			setShowComposer(false);
		} finally {
			setSubmitting(false);
		}
	}
	async function handleActioned(id) {
		await updateFeedbackStatus(id);
		setItems((current) => current.map((item) => item.id === id ? {
			...item,
			status: "actioned"
		} : item));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Feedback Inbox",
			subtitle: "Every signal, unified. Search, filter, triage.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-foreground hover:bg-white/10 transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), " CSV"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setShowComposer((value) => !value),
				className: "inline-flex items-center gap-1.5 rounded-xl bg-gradient-aqua px-3.5 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add feedback"]
			})] })
		}),
		showComposer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
			className: "mb-4 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "grid gap-3 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.customer,
						onChange: (event) => setDraft((current) => ({
							...current,
							customer: event.target.value
						})),
						placeholder: "Customer",
						className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.handle,
						onChange: (event) => setDraft((current) => ({
							...current,
							handle: event.target.value
						})),
						placeholder: "Handle",
						className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.theme,
						onChange: (event) => setDraft((current) => ({
							...current,
							theme: event.target.value
						})),
						placeholder: "Theme",
						className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: draft.channel,
						onChange: (event) => setDraft((current) => ({
							...current,
							channel: event.target.value
						})),
						className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "app",
								children: "App"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "email",
								children: "Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "twitter",
								children: "Twitter"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "review",
								children: "Review"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "chat",
								children: "Chat"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "survey",
								children: "Survey"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: draft.message,
						onChange: (event) => setDraft((current) => ({
							...current,
							message: event.target.value
						})),
						placeholder: "Share the feedback",
						className: "md:col-span-2 min-h-24 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-2 flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowComposer(false),
							className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: submitting,
							className: "rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14]",
							children: submitting ? "Saving…" : "Save feedback"
						})]
					})
				]
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
			className: "p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 md:flex-row md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search customers, themes, messages…",
							className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filters, {
						channel,
						sentiment,
						onChannel: setChannel,
						onSentiment: setSentiment
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 overflow-x-auto scrollbar-thin",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-left text-[11px] uppercase tracking-widest text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "rounded bg-white/5 border-white/10"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Customer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Theme"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Channel"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Sentiment"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-medium",
									children: "Score"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.slice(0, 20).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							onClick: () => setSelected(f),
							className: "border-t border-white/5 hover:bg-white/[0.03] cursor-pointer transition",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "rounded bg-white/5 border-white/10",
										onClick: (e) => e.stopPropagation()
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-7 w-7 rounded-full bg-gradient-to-br from-aqua/40 to-pink/40 flex items-center justify-center text-[10px] font-semibold text-foreground shrink-0",
											children: f.customer.split(" ").map((x) => x[0]).slice(0, 2).join("")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-foreground text-xs font-medium truncate",
												children: f.customer
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-muted-foreground truncate",
												children: f.handle
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3 max-w-md",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "line-clamp-1 text-foreground/90",
										children: f.message
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-aqua",
										children: ["#", f.theme.toLowerCase().split(" ")[0]]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground capitalize",
										children: f.channel
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentPill, { sentiment: f.sentiment })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 w-16 rounded-full bg-white/5 overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-gradient-aqua rounded-full",
												style: { width: `${f.score}%` }
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground font-mono",
											children: f.score
										})]
									})
								})
							]
						}, f.id)) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center justify-between text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Showing 20 of ", filtered.length] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1",
						children: [
							"‹",
							"1",
							"2",
							"3",
							"…",
							"›"
						].map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: `h-7 min-w-[28px] rounded-lg text-[11px] ${p === "1" ? "bg-white/10 text-foreground" : "text-muted-foreground hover:bg-white/5"}`,
							children: p
						}, i))
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			className: "fixed inset-0 z-50 flex",
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 bg-black/50 backdrop-blur-sm",
				onClick: () => setSelected(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.aside, {
				initial: { x: 400 },
				animate: { x: 0 },
				exit: { x: 400 },
				transition: {
					type: "spring",
					damping: 28
				},
				className: "w-full sm:w-[440px] glass-strong border-l border-white/10 p-6 overflow-y-auto scrollbar-thin",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentPill, { sentiment: selected.sentiment }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-lg p-1 hover:bg-white/5 text-muted-foreground",
							onClick: () => setSelected(null),
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-full bg-gradient-to-br from-aqua/50 to-pink/50 flex items-center justify-center text-xs font-semibold text-foreground",
							children: selected.customer.split(" ").map((x) => x[0]).slice(0, 2).join("")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold text-foreground",
							children: selected.customer
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								selected.handle,
								" · ",
								selected.channel
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm text-foreground/90 leading-relaxed",
						children: selected.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid grid-cols-2 gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
								label: "Theme",
								value: selected.theme
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
								label: "Status",
								value: selected.status.replace("_", " ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
								label: "Score",
								value: String(selected.score)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
								label: "Received",
								value: new Date(selected.date).toLocaleDateString()
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 rounded-2xl border border-pink/25 bg-pink/5 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-semibold text-pink flex items-center gap-1.5",
							children: "✨ AI summary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-foreground/85 leading-relaxed",
							children: [
								"Customer is highlighting a workflow friction that aligns with the \"",
								selected.theme,
								"\" theme. Consider linking to the related report."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handleActioned(selected.id),
							className: "flex-1 rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition",
							children: "Mark actioned"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground hover:bg-white/10 transition",
							children: "Assign"
						})]
					})
				]
			})]
		}) })
	] });
}
function Meta({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-white/8 bg-white/[0.02] p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] uppercase tracking-widest text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 text-sm text-foreground capitalize",
			children: value
		})]
	});
}
function Filters({ channel, sentiment, onChannel, onSentiment }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
				label: "Channel",
				value: channel,
				onChange: onChannel,
				options: [
					"all",
					"app",
					"email",
					"twitter",
					"review",
					"chat",
					"survey"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
				label: "Sentiment",
				value: sentiment,
				onChange: onSentiment,
				options: [
					"all",
					"positive",
					"neutral",
					"negative"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-white/10 transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-3.5 w-3.5" }), " More"]
			})
		]
	});
}
function Select({ label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "relative inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 pl-3 pr-2 py-2 text-xs text-muted-foreground hover:bg-white/10 transition cursor-pointer",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [label, ":"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-foreground capitalize",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3 w-3" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				value,
				onChange: (e) => onChange(e.target.value),
				className: "absolute inset-0 opacity-0 cursor-pointer",
				"aria-label": label,
				children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: o,
					children: o
				}, o))
			})
		]
	});
}
//#endregion
export { FeedbackPage as component };
