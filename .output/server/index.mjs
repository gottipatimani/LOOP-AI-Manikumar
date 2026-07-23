globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-05T10:58:57.460Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/api-ZwJytRtQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44b-mIJrPQT8/l4E8SkaXxQ8wTtqZ6M\"",
		"mtime": "2026-07-12T10:00:42.852Z",
		"size": 1099,
		"path": "../public/assets/api-ZwJytRtQ.js"
	},
	"/assets/AnimatePresence-DTQ8832s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104f-//8RNMFi3ZuhXdwJZK4ofMKFlCw\"",
		"mtime": "2026-07-12T10:00:42.847Z",
		"size": 4175,
		"path": "../public/assets/AnimatePresence-DTQ8832s.js"
	},
	"/assets/app-d09hB-eH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22b6-cck82FgPXs82ZFDTCALDMJlP0zw\"",
		"mtime": "2026-07-12T10:00:42.852Z",
		"size": 8886,
		"path": "../public/assets/app-d09hB-eH.js"
	},
	"/assets/app.analytics-BZM--bsc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"987c-lKJoh4e3HhZ3OXQchkk43E7akk0\"",
		"mtime": "2026-07-12T10:00:42.852Z",
		"size": 39036,
		"path": "../public/assets/app.analytics-BZM--bsc.js"
	},
	"/assets/app.index-WJ9kRjlt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29a0-ox9GFQh4hZ2yxmXcSJlHmjrTFiw\"",
		"mtime": "2026-07-12T10:00:42.855Z",
		"size": 10656,
		"path": "../public/assets/app.index-WJ9kRjlt.js"
	},
	"/assets/app.ask-BqIVcehJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dcd-QQ5SJw0zZL59oE1on/gy7ZQQ0cQ\"",
		"mtime": "2026-07-12T10:00:42.852Z",
		"size": 7629,
		"path": "../public/assets/app.ask-BqIVcehJ.js"
	},
	"/assets/app.feedback-Cl-b0IhX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f1f-C9cP7DtCmTQ5Db17EPZbL7Mv7ac\"",
		"mtime": "2026-07-12T10:00:42.854Z",
		"size": 12063,
		"path": "../public/assets/app.feedback-Cl-b0IhX.js"
	},
	"/assets/app.profile-BkCvoSTY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"159f-u3tG+HXyoRV0t2ycGVKYXKQqCa8\"",
		"mtime": "2026-07-12T10:00:42.855Z",
		"size": 5535,
		"path": "../public/assets/app.profile-BkCvoSTY.js"
	},
	"/assets/app.notifications-CXakAFp9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d9-EOgGTdpGHBbV4pGXHxsIDefIY3I\"",
		"mtime": "2026-07-12T10:00:42.855Z",
		"size": 1753,
		"path": "../public/assets/app.notifications-CXakAFp9.js"
	},
	"/assets/app.reports-BjtH7Es4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14d5-RkFlDd8KKDJkx0sZHm8c7/6ZZbg\"",
		"mtime": "2026-07-12T10:00:42.856Z",
		"size": 5333,
		"path": "../public/assets/app.reports-BjtH7Es4.js"
	},
	"/assets/app.settings-CsH9YLeH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb3-I7lC+iPG/4xR0MGOmdeQJ87aCMY\"",
		"mtime": "2026-07-12T10:00:42.856Z",
		"size": 11187,
		"path": "../public/assets/app.settings-CsH9YLeH.js"
	},
	"/assets/app.themes-Cv1VWxyb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c5-sXOIpm6VcKoI2M3Pc8Za+loAu3A\"",
		"mtime": "2026-07-12T10:00:42.856Z",
		"size": 4293,
		"path": "../public/assets/app.themes-Cv1VWxyb.js"
	},
	"/assets/app.users-D2bx0JoG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b05-vLZY+j7UhwVhxBZAUidhpNPdgaA\"",
		"mtime": "2026-07-12T10:00:42.856Z",
		"size": 6917,
		"path": "../public/assets/app.users-D2bx0JoG.js"
	},
	"/assets/arrow-right-C1xZYlbV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-jJ6ixH+HE+E3rx4BkYtxNw0zt+g\"",
		"mtime": "2026-07-12T10:00:42.856Z",
		"size": 165,
		"path": "../public/assets/arrow-right-C1xZYlbV.js"
	},
	"/assets/arrow-up-right-B1WGCbd5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11b-vjveulk+m5nsNVGdGXz5/RwBNW0\"",
		"mtime": "2026-07-12T10:00:42.856Z",
		"size": 283,
		"path": "../public/assets/arrow-up-right-B1WGCbd5.js"
	},
	"/assets/AuroraBackground-0n5abFfJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7f8-Kx+jUm3WTaiHEhmSSUZsWyOn4Ao\"",
		"mtime": "2026-07-12T10:00:42.850Z",
		"size": 2040,
		"path": "../public/assets/AuroraBackground-0n5abFfJ.js"
	},
	"/assets/AuthLayout-Dxs0Ym3U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"768-eyNuBqs27eDY8kDcXppoHKjoJUk\"",
		"mtime": "2026-07-12T10:00:42.850Z",
		"size": 1896,
		"path": "../public/assets/AuthLayout-Dxs0Ym3U.js"
	},
	"/assets/bell-rUqm6UV1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-5oj4HTmg9rwcDclJMZL55S5uR7I\"",
		"mtime": "2026-07-12T10:00:42.858Z",
		"size": 290,
		"path": "../public/assets/bell-rUqm6UV1.js"
	},
	"/assets/chart-line-0JQHfMXB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b8-P3eMWR5l5IVlhQ+hMiXg2ZrZDZs\"",
		"mtime": "2026-07-12T10:00:42.858Z",
		"size": 184,
		"path": "../public/assets/chart-line-0JQHfMXB.js"
	},
	"/assets/chevron-down-CWynokkF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-0d01APHgJPVPqmmiNH6ivoGuM04\"",
		"mtime": "2026-07-12T10:00:42.858Z",
		"size": 128,
		"path": "../public/assets/chevron-down-CWynokkF.js"
	},
	"/assets/createLucideIcon-B_1GbDvl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab-Y4enwiXY2yAcF1Gu2b12sxHBTW8\"",
		"mtime": "2026-07-12T10:00:42.859Z",
		"size": 1195,
		"path": "../public/assets/createLucideIcon-B_1GbDvl.js"
	},
	"/assets/AreaChart-DXcYp2gh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45b6f-ahR+T8Keh4kHCQyaT6SFJ9/WTJU\"",
		"mtime": "2026-07-12T10:00:42.847Z",
		"size": 285551,
		"path": "../public/assets/AreaChart-DXcYp2gh.js"
	},
	"/assets/download-h2Li2AwU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-R7Gmub+bckvVBDVjUIjZl9b/+HA\"",
		"mtime": "2026-07-12T10:00:42.859Z",
		"size": 232,
		"path": "../public/assets/download-h2Li2AwU.js"
	},
	"/assets/file-text-CS4H4JTA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"181-GCl1o0SSFeLew+lF2DPY2al8Ahc\"",
		"mtime": "2026-07-12T10:00:42.859Z",
		"size": 385,
		"path": "../public/assets/file-text-CS4H4JTA.js"
	},
	"/assets/forgot-password-DS-gsnfv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33e-dhgrMIcQptnqEF0L2IJ2w1hnCyA\"",
		"mtime": "2026-07-12T10:00:42.859Z",
		"size": 830,
		"path": "../public/assets/forgot-password-DS-gsnfv.js"
	},
	"/assets/GlassCard-Df2imkuh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"128-Saeg6Vds8TTljX/N7dcLEB6AN0U\"",
		"mtime": "2026-07-12T10:00:42.851Z",
		"size": 296,
		"path": "../public/assets/GlassCard-Df2imkuh.js"
	},
	"/assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2": {
		"type": "font/woff2",
		"etag": "\"6568-cF1iUGbboMFZ8TfnP5HiMgl9II0\"",
		"mtime": "2026-07-12T10:00:42.871Z",
		"size": 25960,
		"path": "../public/assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2"
	},
	"/assets/inter-cyrillic-wght-normal-DqGufNeO.woff2": {
		"type": "font/woff2",
		"etag": "\"493c-n3Oy9D6jvzfMjpClqox+Zo7ERQQ\"",
		"mtime": "2026-07-12T10:00:42.871Z",
		"size": 18748,
		"path": "../public/assets/inter-cyrillic-wght-normal-DqGufNeO.woff2"
	},
	"/assets/inter-greek-ext-wght-normal-DlzME5K_.woff2": {
		"type": "font/woff2",
		"etag": "\"2be0-BP5iTzJeB8nLqYAgKpWNi5o1Zm8\"",
		"mtime": "2026-07-12T10:00:42.871Z",
		"size": 11232,
		"path": "../public/assets/inter-greek-ext-wght-normal-DlzME5K_.woff2"
	},
	"/assets/inter-greek-wght-normal-CkhJZR-_.woff2": {
		"type": "font/woff2",
		"etag": "\"4a34-xor/hj4YNqI52zFecXnUbzQ4Xs4\"",
		"mtime": "2026-07-12T10:00:42.872Z",
		"size": 18996,
		"path": "../public/assets/inter-greek-wght-normal-CkhJZR-_.woff2"
	},
	"/assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2": {
		"type": "font/woff2",
		"etag": "\"280c-nBythjoDQ0+5wVAendJ6wU7Xz2M\"",
		"mtime": "2026-07-12T10:00:42.874Z",
		"size": 10252,
		"path": "../public/assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2"
	},
	"/assets/inter-latin-wght-normal-Dx4kXJAl.woff2": {
		"type": "font/woff2",
		"etag": "\"bc80-8R1ym7Ck2DUNLqPQ/AYs9u8tUpg\"",
		"mtime": "2026-07-12T10:00:42.872Z",
		"size": 48256,
		"path": "../public/assets/inter-latin-wght-normal-Dx4kXJAl.woff2"
	},
	"/assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2": {
		"type": "font/woff2",
		"etag": "\"14c4c-zz61D7IQFMB9QxHvTAOk/Vh4ibQ\"",
		"mtime": "2026-07-12T10:00:42.872Z",
		"size": 85068,
		"path": "../public/assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2"
	},
	"/assets/jetbrains-mono-cyrillic-wght-normal-D73BlboJ.woff2": {
		"type": "font/woff2",
		"etag": "\"2f4c-WiAGfn140d4QND3ayQWaCHF8rbE\"",
		"mtime": "2026-07-12T10:00:42.874Z",
		"size": 12108,
		"path": "../public/assets/jetbrains-mono-cyrillic-wght-normal-D73BlboJ.woff2"
	},
	"/assets/jetbrains-mono-greek-wght-normal-Bw9x6K1M.woff2": {
		"type": "font/woff2",
		"etag": "\"232c-Dnz9DhH4c266e6TziU1pxRkV6FY\"",
		"mtime": "2026-07-12T10:00:42.876Z",
		"size": 9004,
		"path": "../public/assets/jetbrains-mono-greek-wght-normal-Bw9x6K1M.woff2"
	},
	"/assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2": {
		"type": "font/woff2",
		"etag": "\"3b5c-HLF7Wvs2Z1IA1cPRs6jnor8OUQ4\"",
		"mtime": "2026-07-12T10:00:42.876Z",
		"size": 15196,
		"path": "../public/assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2"
	},
	"/assets/jetbrains-mono-vietnamese-wght-normal-Bt-aOZkq.woff2": {
		"type": "font/woff2",
		"etag": "\"1d50-/Re0MyD6BV8h81wBPVijGZH5GBs\"",
		"mtime": "2026-07-12T10:00:42.878Z",
		"size": 7504,
		"path": "../public/assets/jetbrains-mono-vietnamese-wght-normal-Bt-aOZkq.woff2"
	},
	"/assets/index-Dgyb977A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"521b9-BvjiphovTKxVr086yQqDUV1re+8\"",
		"mtime": "2026-07-12T10:00:42.847Z",
		"size": 336313,
		"path": "../public/assets/index-Dgyb977A.js"
	},
	"/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2": {
		"type": "font/woff2",
		"etag": "\"9dd4-5yd+cUUhzrXxdMyYebUeD0qml1M\"",
		"mtime": "2026-07-12T10:00:42.876Z",
		"size": 40404,
		"path": "../public/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2"
	},
	"/assets/jsx-runtime-D8nDyRPw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2210-qrBAUPDOR8ROKpBVNEla8AGnGKU\"",
		"mtime": "2026-07-12T10:00:42.862Z",
		"size": 8720,
		"path": "../public/assets/jsx-runtime-D8nDyRPw.js"
	},
	"/assets/loop-dummy-DNW8R_Uk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"111b-2wquMOt/FUaZrPO2XcYehtxF7QI\"",
		"mtime": "2026-07-12T10:00:42.862Z",
		"size": 4379,
		"path": "../public/assets/loop-dummy-DNW8R_Uk.js"
	},
	"/assets/login-C6BFdPhN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"884-N0RFNcDkXORfTVmtekLUOA38U2s\"",
		"mtime": "2026-07-12T10:00:42.862Z",
		"size": 2180,
		"path": "../public/assets/login-C6BFdPhN.js"
	},
	"/assets/PageHeader-BfwnT6Mc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21c-IvMqCU1MSJGkSJLd/IOlXLfyqbA\"",
		"mtime": "2026-07-12T10:00:42.851Z",
		"size": 540,
		"path": "../public/assets/PageHeader-BfwnT6Mc.js"
	},
	"/assets/message-square-Ln71GcDv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9-5RnSqZlUFan12GvTZ986j9VgZRM\"",
		"mtime": "2026-07-12T10:00:42.862Z",
		"size": 233,
		"path": "../public/assets/message-square-Ln71GcDv.js"
	},
	"/assets/plus-Fr4wl8yn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-MATXIijJVHHyX2n8wxJIwEmY3e8\"",
		"mtime": "2026-07-12T10:00:42.863Z",
		"size": 153,
		"path": "../public/assets/plus-Fr4wl8yn.js"
	},
	"/assets/proxy-BRh5b15N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d847-g5Z16IeHouAYf8fM3qu3pArI4Xk\"",
		"mtime": "2026-07-12T10:00:42.863Z",
		"size": 120903,
		"path": "../public/assets/proxy-BRh5b15N.js"
	},
	"/assets/SentimentPill-B_K_Ygbi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b3-rh5dFg0nUw5D5uGzS+qAp02/5tA\"",
		"mtime": "2026-07-12T10:00:42.851Z",
		"size": 691,
		"path": "../public/assets/SentimentPill-B_K_Ygbi.js"
	},
	"/assets/search-Df6DAPEk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-J1NUh97cvopnFZUMvwgNzT/Pf4E\"",
		"mtime": "2026-07-12T10:00:42.866Z",
		"size": 174,
		"path": "../public/assets/search-Df6DAPEk.js"
	},
	"/assets/routes-BoolCIyS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68f0-UQ+tEH3IcTDfrLKNpKMhRqKFr4U\"",
		"mtime": "2026-07-12T10:00:42.865Z",
		"size": 26864,
		"path": "../public/assets/routes-BoolCIyS.js"
	},
	"/assets/signup-CgOseKtk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84a-/a84NbLYZqcb6ymLzqLrO3RzTEc\"",
		"mtime": "2026-07-12T10:00:42.866Z",
		"size": 2122,
		"path": "../public/assets/signup-CgOseKtk.js"
	},
	"/assets/shield-check-BE83zHjA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-NclHJwP5EzC5TirYqN4d2ExD+XE\"",
		"mtime": "2026-07-12T10:00:42.866Z",
		"size": 320,
		"path": "../public/assets/shield-check-BE83zHjA.js"
	},
	"/assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2": {
		"type": "font/woff2",
		"etag": "\"49fc-F0LVbRNUJhx55ziZ6erFdGulAH0\"",
		"mtime": "2026-07-12T10:00:42.878Z",
		"size": 18940,
		"path": "../public/assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2"
	},
	"/assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2": {
		"type": "font/woff2",
		"etag": "\"1a38-xA/sTKWi+gmM69jUei5Rxd5DXqY\"",
		"mtime": "2026-07-12T10:00:42.879Z",
		"size": 6712,
		"path": "../public/assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2"
	},
	"/assets/sparkles-Bq60iRIO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee-tcOXQooxZPzqkET7aLi3fbF7LvU\"",
		"mtime": "2026-07-12T10:00:42.868Z",
		"size": 494,
		"path": "../public/assets/sparkles-Bq60iRIO.js"
	},
	"/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2": {
		"type": "font/woff2",
		"etag": "\"5710-wHgeovKQE4JtweuNtA9NQA2d9xA\"",
		"mtime": "2026-07-12T10:00:42.878Z",
		"size": 22288,
		"path": "../public/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2"
	},
	"/assets/users-C_86a07P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-yJy+OSsF3h+eAbaIGAq7DEkpnIk\"",
		"mtime": "2026-07-12T10:00:42.869Z",
		"size": 539,
		"path": "../public/assets/users-C_86a07P.js"
	},
	"/assets/triangle-alert-3tTuYUn5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-WgzSYbLmZmukOD+sMsJMw1pgyE0\"",
		"mtime": "2026-07-12T10:00:42.868Z",
		"size": 265,
		"path": "../public/assets/triangle-alert-3tTuYUn5.js"
	},
	"/assets/with-selector-CFp_xsem.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f3-hdcCzxRbP1mbtadIpj5TC18RT4o\"",
		"mtime": "2026-07-12T10:00:42.869Z",
		"size": 5107,
		"path": "../public/assets/with-selector-CFp_xsem.js"
	},
	"/assets/utils-B6KiDbIe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a7d-iNkBSvaSyIjvZOzWoTvEa49qwcI\"",
		"mtime": "2026-07-12T10:00:42.869Z",
		"size": 27261,
		"path": "../public/assets/utils-B6KiDbIe.js"
	},
	"/assets/StatCard-DpJtuzTp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14af0-0cJLpYexCpemXg+buQrG6DyoLVg\"",
		"mtime": "2026-07-12T10:00:42.852Z",
		"size": 84720,
		"path": "../public/assets/StatCard-DpJtuzTp.js"
	},
	"/assets/zap-C1I2ZpgR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106-0lDxiCotlOaIYO5q/elQDrqZ3Vo\"",
		"mtime": "2026-07-12T10:00:42.870Z",
		"size": 262,
		"path": "../public/assets/zap-C1I2ZpgR.js"
	},
	"/assets/x-DSGAjANB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-WxHrmsJOJmuNp0TnIch3bRILnZY\"",
		"mtime": "2026-07-12T10:00:42.870Z",
		"size": 154,
		"path": "../public/assets/x-DSGAjANB.js"
	},
	"/assets/styles-BeSZizof.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a1d5-WVLVg/vRyULkTwSa/BnwUed51/w\"",
		"mtime": "2026-07-12T10:00:42.880Z",
		"size": 106965,
		"path": "../public/assets/styles-BeSZizof.css"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_QjNGPV = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_QjNGPV
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
