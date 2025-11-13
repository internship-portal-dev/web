import "clsx";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "../../../chunks/state.svelte.js";
import { d as baseCallAPI } from "../../../chunks/clientFetch.js";
const load = async () => {
  const response = await baseCallAPI.get("organization/get-structure");
  if (response.data.success && response.data.data) {
    return {
      faculties: response.data.data.faculties,
      departments: response.data.data.departments
    };
  }
  return {
    faculties: [],
    departments: []
  };
};
export {
  load
};
