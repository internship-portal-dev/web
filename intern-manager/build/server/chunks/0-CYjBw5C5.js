const load = async ({ locals }) => {
  if (locals?.accessToken && locals?.userRole) {
    return {
      login: true,
      at: locals.accessToken,
      role: locals.userRole
    };
  }
  return { login: false };
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 0;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-Bt-QARWA.js')).default;
const universal = {
  "ssr": false,
  "prerender": false
};
const universal_id = "src/routes/+layout.ts";
const server_id = "src/routes/+layout.server.ts";
const imports = ["_app/immutable/nodes/0.UvSro3Us.js","_app/immutable/chunks/IZq5YKnB.js","_app/immutable/chunks/Dp1pRcYw.js","_app/immutable/chunks/DU5Jm9HD.js","_app/immutable/chunks/CY9bS6QJ.js"];
const stylesheets = ["_app/immutable/assets/0.CjKROUOV.css"];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets, universal, universal_id };
//# sourceMappingURL=0-CYjBw5C5.js.map
