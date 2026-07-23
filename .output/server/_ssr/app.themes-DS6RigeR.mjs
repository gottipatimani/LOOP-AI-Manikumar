import { t as motion } from "../_libs/framer-motion.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { K as ArrowDownRight, W as ArrowUpRight, f as Sparkles, v as Search } from "../_libs/lucide-react.mjs";
import { t as PageHeader } from "./PageHeader-np7pz2qK.mjs";
import { t as GlassCard } from "./GlassCard-dp3GnJpc.mjs";
import { a as THEME_BARS } from "./loop-dummy-D6hzblgH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.themes-DS6RigeR.js
var import_jsx_runtime = require_jsx_runtime();
function Themes() {
	const summaries = [
		"Customers mention friction during the second onboarding step; suggested simplifying the setup wizard.",
		"Praise for improved accuracy of AI answers; users compare it favorably to legacy tools.",
		"Pricing is a common concern for teams under 10 seats; requests for a startup tier are recurring.",
		"iOS analytics tab crashes are trending sharply upward — a spike in the last 7 days.",
		"Performance improvements are noticed; several users highlight the faster dashboard load.",
		"Integrations, especially Slack, are the top requested addition across all channels.",
		"Users would like more granular notification controls per theme and per channel.",
		"Praise for the dashboard aesthetics — repeatedly compared to Linear and Notion."
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Theme Intelligence",
			subtitle: "Auto-clustered from your feedback, updated in real time.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					placeholder: "Search themes",
					className: "bg-transparent w-40 focus:outline-none text-foreground placeholder:text-muted-foreground"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: THEME_BARS.map((t, i) => {
				const up = t.growth >= 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						y: 12
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { delay: i * .04 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						hover: true,
						className: "p-5 h-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-9 w-9 rounded-2xl bg-gradient-aqua flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[#070B14]" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase tracking-widest text-muted-foreground",
										children: "Theme"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-base font-semibold text-foreground",
										children: t.theme
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${up ? "bg-[#00E676]/10 text-[#00E676]" : "bg-[#FF5D73]/10 text-[#FF5D73]"}`,
									children: [
										up ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, { className: "h-3 w-3" }),
										" ",
										Math.abs(t.growth),
										"%"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted-foreground leading-relaxed line-clamp-3",
								children: summaries[i % summaries.length]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-end justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-muted-foreground",
									children: "Mentions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-semibold text-foreground",
									children: t.mentions
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkline, {})]
							})
						]
					})
				}, t.theme);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
			className: "p-6 mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-semibold text-foreground",
					children: "Theme timeline"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Emergence of themes over the last 90 days."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 space-y-3",
					children: THEME_BARS.slice(0, 6).map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-40 text-xs text-foreground truncate",
								children: t.theme
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 relative h-3 rounded-full bg-white/5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-0 left-[10%] right-[10%] h-full rounded-full bg-gradient-aqua opacity-70",
									style: {
										left: `${i * 8 % 40}%`,
										right: `${100 - i * 12 % 50 - 40}%`
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-16 text-right text-[10px] text-muted-foreground",
								children: [t.mentions, " pts"]
							})
						]
					}, t.theme))
				})
			]
		})
	] });
}
function Sparkline() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex items-end gap-0.5 h-10",
		children: [
			10,
			13,
			9,
			15,
			12,
			18,
			14,
			20,
			17,
			22,
			19,
			24
		].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-1 rounded-sm bg-gradient-to-t from-aqua/40 to-aqua",
			style: { height: h + "px" }
		}, i))
	});
}
//#endregion
export { Themes as component };
