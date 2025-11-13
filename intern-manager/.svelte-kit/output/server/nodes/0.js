import * as server from '../entries/pages/_layout.server.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const universal = {
  "ssr": false,
  "prerender": true
};
export const universal_id = "src/routes/+layout.ts";
export { server };
export const server_id = "src/routes/+layout.server.ts";
export const imports = ["_app/immutable/nodes/0.BNdY5igQ.js","_app/immutable/chunks/CwOElJG1.js","_app/immutable/chunks/Bq0RK65K.js","_app/immutable/chunks/Dndr7Um4.js","_app/immutable/chunks/s5bMLNz6.js","_app/immutable/chunks/Cs8AySi4.js","_app/immutable/chunks/CTr26fPm.js","_app/immutable/chunks/BwfPIIXf.js"];
export const stylesheets = ["_app/immutable/assets/0.C6clc8VQ.css"];
export const fonts = [];
