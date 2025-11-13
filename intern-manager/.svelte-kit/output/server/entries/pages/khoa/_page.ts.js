import "clsx";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "../../../chunks/state.svelte.js";
import { l as loadAPI } from "../../../chunks/clientFetch.js";
import { p as public_env } from "../../../chunks/shared-server.js";
const load = async ({ parent, url }) => {
  await parent();
  const next = url.searchParams.get("next");
  const prev = url.searchParams.get("prev");
  const limit = public_env.PUBLIC_VITE_LIMIT_PAGINATION;
  const detailsParams = { limit, type: "khoa" };
  if (next) detailsParams.next = next;
  if (prev) detailsParams.prev = prev;
  const response_details = await loadAPI.get("intern/get-details-intern", { params: detailsParams });
  const response_stats = await loadAPI.get("intern/get-stats", { params: { type: "khoa" } });
  const response_assign = await loadAPI.get("intern/assign-department");
  if (response_details.data.success && response_details.data.data && response_stats.data.success && response_stats.data.data && response_assign.data.success && response_assign.data.data)
    return {
      details: response_details.data.data,
      stats: response_stats.data.data,
      assign: response_assign.data.data
    };
  return {
    details: {
      statusActive: 0,
      statusPause: 0,
      pageInfo: {
        nextCursor: null,
        prevCursor: null,
        nextPage: false,
        prevPage: false
      },
      students: []
    },
    stats: {
      total: 0,
      active: 0,
      paused: 0
    },
    assign: {
      departments: []
    }
  };
};
export {
  load
};
