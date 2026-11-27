import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Moon, c as Instagram, d as ChevronRight, f as Calendar, i as Play, l as Globe, o as Mic, r as Sun, s as Linkedin, t as Youtube, u as Facebook } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CU-rIoWA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var featured = [
	{
		label: "Watch the show",
		hint: "YouTube",
		href: "https://www.youtube.com/@Thekimberlycloudshow39",
		icon: Play
	},
	{
		label: "Listen on Spotify",
		hint: "Season 6",
		href: "https://open.spotify.com/show/6NhHh0Qvp693JKMW0lBewO",
		icon: Mic
	},
	{
		label: "Official website",
		hint: "Episodes and updates",
		href: "https://www.thekimberlycloudshow.org/",
		icon: Globe
	},
	{
		label: "Book a guest spot",
		hint: "Calendly",
		href: "https://calendly.com/thekimberlycloudshow/thekimberlycloudshow",
		icon: Calendar
	}
];
var socials = [
	{
		label: "YouTube",
		href: "https://www.youtube.com/@Thekimberlycloudshow39",
		icon: Youtube
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/thekimberlycloudshow39/",
		icon: Instagram
	},
	{
		label: "Facebook",
		href: "https://www.facebook.com/thekimberlycloudshow39",
		icon: Facebook
	},
	{
		label: "X",
		href: "https://x.com/KCSEXPERIENCE84",
		icon: "x"
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/thekimberlycloudshow",
		icon: Linkedin
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-5 pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mt-2 flex flex-col items-center text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/avatar.jpg",
						alt: "Kimberly M. Cloud",
						width: 512,
						height: 512,
						className: "size-28 rounded-full object-cover ring-2 ring-gold ring-offset-4 ring-offset-bg sm:size-32"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-xs font-medium tracking-widest text-gold uppercase",
						children: "The Kimberly Cloud Show"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-2 text-4xl leading-tight font-medium text-fg sm:text-5xl",
						children: "Kimberly M. Cloud"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Host, veteran, and founder"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-base leading-normal text-fg",
						children: "Conversations on leadership, business, and the stories people carry. Veteran-owned media — on YouTube, radio, and podcast."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mt-8 flex flex-col gap-3",
				"aria-label": "Featured links",
				children: featured.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedButton, { item }, item.href))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				"aria-label": "Social profiles",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs font-medium tracking-widest text-muted uppercase",
					children: "Follow"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex items-center justify-center gap-2",
					children: socials.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						target: "_blank",
						rel: "noopener noreferrer",
						"aria-label": item.label,
						className: "grid size-11 place-items-center rounded-full border border-line bg-surface text-fg transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
						children: item.icon === "x" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(XMark, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
							className: "size-5",
							"aria-hidden": true
						})
					}) }, item.label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-auto pt-10 text-center text-xs text-muted",
				children: "The Kimberly Cloud Show LLC"
			})
		]
	});
}
function FeaturedButton({ item }) {
	const Icon = item.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: item.href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "group flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:shadow-lift focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-10 shrink-0 place-items-center rounded-full bg-bg text-gold",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-5",
					"aria-hidden": true
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-base font-medium text-fg",
					children: item.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm text-muted",
					children: item.hint
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
				className: "size-5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-gold",
				"aria-hidden": true
			})
		]
	});
}
function ThemeToggle() {
	const [theme, setTheme] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
	}, []);
	function toggle() {
		const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
		document.documentElement.dataset.theme = next;
		localStorage.setItem("kc-theme", next);
		setTheme(next);
	}
	const isLight = theme === "light";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: toggle,
		"aria-label": isLight ? "Switch to dark theme" : "Switch to light theme",
		className: "grid size-11 place-items-center rounded-full border border-line bg-surface text-fg transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
		children: isLight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-5" })
	});
}
function XMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "size-4",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M14.23 10.16 22.14 1h-1.88l-6.86 7.95L7.9 1H1l8.3 12.06L1 23h1.88l7.26-8.41L15.1 23H22l-7.77-12.84Zm-2.57 2.98-.84-1.2L4.56 2.43h2.88l5.4 7.72.84 1.2 7.02 10.04h-2.88l-5.16-7.25Z"
		})
	});
}
//#endregion
export { Home as component };
