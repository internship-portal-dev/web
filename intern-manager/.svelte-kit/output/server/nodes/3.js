

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/_page.svelte.js')).default;
export const universal = {
  "ssr": false,
  "prerender": true
};
export const universal_id = "src/routes/admin/+page.ts";
export const imports = ["_app/immutable/nodes/3.BQGIzcKD.js","_app/immutable/chunks/Dndr7Um4.js","_app/immutable/chunks/Bq0RK65K.js","_app/immutable/chunks/s5bMLNz6.js","_app/immutable/chunks/CwOElJG1.js","_app/immutable/chunks/Cs8AySi4.js","_app/immutable/chunks/CTr26fPm.js","_app/immutable/chunks/BYLGh3IF.js","_app/immutable/chunks/BwfPIIXf.js","_app/immutable/chunks/BsqbAsZA.js"];
export const stylesheets = [];
export const fonts = [];
