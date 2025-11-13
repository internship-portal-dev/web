import { A as AT } from "../../chunks/clientFetch.js";
import "clsx";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "../../chunks/state.svelte.js";
const ssr = false;
const prerender = true;
const load = async ({ data }) => {
  if (data?.at) {
    AT.set(data.at);
  }
  return data;
};
export {
  load,
  prerender,
  ssr
};
