const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.ClQs0w1w.js",app:"_app/immutable/entry/app.Ca9EWBX4.js",imports:["_app/immutable/entry/start.ClQs0w1w.js","_app/immutable/chunks/IZq5YKnB.js","_app/immutable/entry/app.Ca9EWBX4.js","_app/immutable/chunks/Dp1pRcYw.js","_app/immutable/chunks/IZq5YKnB.js","_app/immutable/chunks/DU5Jm9HD.js","_app/immutable/chunks/CY9bS6QJ.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:true},
		nodes: [
			__memo(() => import('./chunks/0-CYjBw5C5.js')),
			__memo(() => import('./chunks/1-D0FTPcc3.js')),
			__memo(() => import('./chunks/2-DgSdWdy5.js')),
			__memo(() => import('./chunks/3-NToGEvQQ.js')),
			__memo(() => import('./chunks/4-Drd6ABow.js')),
			__memo(() => import('./chunks/5-CYu2YTU3.js')),
			__memo(() => import('./chunks/6-DX_U6lkn.js')),
			__memo(() => import('./chunks/7-6aL-yU_n.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/admin",
				pattern: /^\/admin\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/dang-ky",
				pattern: /^\/dang-ky\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/don-vi",
				pattern: /^\/don-vi\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/khoa",
				pattern: /^\/khoa\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/sinh-vien",
				pattern: /^\/sinh-vien\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 7 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

const prerendered = new Set([]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
