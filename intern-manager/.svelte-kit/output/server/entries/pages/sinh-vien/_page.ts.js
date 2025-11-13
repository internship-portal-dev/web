import "clsx";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "../../../chunks/state.svelte.js";
import { l as loadAPI } from "../../../chunks/clientFetch.js";
const load = async ({ parent }) => {
  await parent();
  const response = await loadAPI.get(
    "intern/get-profile"
  );
  if (response.data.success && response.data.data) {
    return response.data.data;
  }
  return {
    error: response.data.message,
    fullName: "",
    hoursTotals: 0,
    hoursThisMonth: 0,
    daysTotals: 0,
    faculty: "",
    department: "",
    batch: "",
    project: "",
    status: "",
    sizeTeam: 0,
    timeSheet: [],
    monthlySummary: [],
    report: [],
    advisor: {
      fullName: "",
      faculty: "",
      phoneNumber: ""
    }
  };
};
export {
  load
};
