import { d as ensure_array_like, e as escape_html, c as attr, m as maybe_selected, i as attr_class, j as stringify, b as store_get, u as unsubscribe_stores, a as pop, p as push } from "../../../chunks/index2.js";
import { c as apiSuccessFalse } from "../../../chunks/clientFetch.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "../../../chunks/state.svelte.js";
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let { data } = $$props;
  let keywordSearch = "";
  let selecteddepartment = "all";
  let selectedStatus = "all";
  let newInterns = [];
  let selectedNewInternIds = [];
  let searchResults = [];
  const displayedStudents = (() => {
    if (keywordSearch.trim() || selectedStatus !== "all" || selecteddepartment !== "all") {
      return searchResults;
    } else {
      return data.details?.students ?? [];
    }
  })();
  const departments = Array.from(new Set((data.details?.students ?? []).map((s) => s.department)));
  const each_array = ensure_array_like(data.assign?.departments ?? []);
  const each_array_1 = ensure_array_like(departments);
  const each_array_2 = ensure_array_like(displayedStudents);
  const each_array_3 = ensure_array_like(newInterns);
  $$payload.out.push(`<div class="drawer lg:drawer-open"><input id="khoa-drawer" type="checkbox" class="drawer-toggle"/> <div class="drawer-content"><div><input type="radio" name="my_tabs" id="tab-dashboard" class="peer hidden" checked/> <div class="peer-checked:flex hidden flex-col p-4 gap-6"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tổng quan khoa</h2> <label for="my-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="flex flex-col lg:flex-row gap-4"><div class="stats shadow w-full"><div class="stat"><div class="stat-title">Tổng số thực tập sinh</div> <div class="stat-value">${escape_html(data.stats.total)}</div></div> <div class="stat"><div class="stat-title">Ngừng thực tập</div> <div class="stat-value text-warning">${escape_html(data.stats.paused)}</div></div> <div class="stat"><div class="stat-title">Đang thực tập</div> <div class="stat-value text-success">${escape_html(data.stats.active)}</div></div></div></div> <div class="grid grid-cols-1"><div class="card bg-base-100 shadow"><div class="card-body"><h2 class="card-title">Phân bổ theo đơn vị</h2> <div class="overflow-x-auto"><table class="table"><thead><tr><th>Đơn vị</th><th>Tổng SV</th><th>Đang TT</th><th>Tạm ngừng</th></tr></thead><tbody><!--[-->`);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let dept = each_array[$$index];
    $$payload.out.push(`<tr><td>${escape_html(dept.fullName)}</td><td>${escape_html(dept.totalInterns)}</td><td><span class="badge badge-success">${escape_html(dept.activeInterns)}</span></td><td><span class="badge badge-warning">${escape_html(dept.pausedInterns)}</span></td></tr>`);
  }
  $$payload.out.push(`<!--]--></tbody></table></div></div></div></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex flex-col gap-3"><div class="grid grid-cols-1 md:grid-cols-3 gap-3"><div class="form-control"><label class="input input-bordered flex items-center gap-2 w-full"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 opacity-70"><path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z" clip-rule="evenodd"></path></svg> <input aria-label="Tìm kiếm sinh viên" type="text" class="grow" placeholder="Tìm theo tên / MSSV"${attr("value", keywordSearch)}/></label></div> <div class="form-control"><select class="select select-bordered">`);
  $$payload.select_value = selecteddepartment;
  $$payload.out.push(`<option value="all"${maybe_selected($$payload, "all")}>Đơn vị: Tất cả</option><!--[-->`);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let dept = each_array_1[$$index_1];
    $$payload.out.push(`<option${attr("value", dept)}${maybe_selected($$payload, dept)}>${escape_html(dept)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div> <div class="form-control"><select class="select select-bordered">`);
  $$payload.select_value = selectedStatus;
  $$payload.out.push(`<option value="all"${maybe_selected($$payload, "all")}>Trạng thái: Tất cả</option><option value="active"${maybe_selected($$payload, "active")}>Đang thực tập</option><option value="paused"${maybe_selected($$payload, "paused")}>Tạm ngưng</option>`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div></div></div> <div class="overflow-x-auto"><table class="table"><thead><tr><th>Tên</th><th>MSSV</th><th>Lớp</th><th>Số điện thoại</th><th>Email</th><th>CCCD</th><th>Lần đầu</th><th>Khoa</th><th>Đơn vị</th><th>Vị trí</th><th>Trạng thái</th></tr></thead><tbody><!--[-->`);
  for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
    let student = each_array_2[$$index_2];
    $$payload.out.push(`<tr><td><div class="flex items-center gap-3"><div><div class="font-medium">${escape_html(student.fullName)}</div> <div class="text-sm opacity-70">Tổng: ${escape_html(student.hoursTotals)}h</div></div></div></td><td>${escape_html(student.studentCode)}</td><td>${escape_html(student.class)}</td><td>${escape_html(student.phoneNumber)}</td><td>${escape_html(student.email)}</td><td>${escape_html(student.idCard)}</td><td>${escape_html(student.isFirst ? "Có" : "Không")}</td><td>${escape_html(student.faculty)}</td><td>${escape_html(student.department)}</td><td>${escape_html(student.position)}</td><td><div${attr_class(`badge ${stringify(student.status === "active" ? "badge-success" : "badge-warning")} whitespace-nowrap`)}>${escape_html(student.status === "active" ? "Đang thực tập" : "Tạm ngừng")}</div></td></tr>`);
  }
  $$payload.out.push(`<!--]--></tbody></table></div></div></div> <div class="flex justify-center mt-4">`);
  if (data.details?.pageInfo) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="btn-group">`);
    if (data.details.pageInfo.prevCursor) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<a class="btn"${attr("href", "?prev=" + encodeURIComponent(data.details.pageInfo.prevCursor))} aria-label="Prev page">« Prev</a>`);
    } else {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`<button class="btn btn-disabled" disabled aria-label="Prev page">« Prev</button>`);
    }
    $$payload.out.push(`<!--]--> `);
    if (data.details.pageInfo.nextCursor) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<a class="btn"${attr("href", "?next=" + encodeURIComponent(data.details.pageInfo.nextCursor))} aria-label="Next page">Next »</a>`);
    } else {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`<button class="btn btn-disabled" disabled aria-label="Next page">Next »</button>`);
    }
    $$payload.out.push(`<!--]--></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div></div></div> <div><input type="radio" name="my_tabs" id="tab-process" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Báo cáo &amp; Thống kê</h2> <label for="my-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="grid grid-cols-1 md:grid-cols-1 gap-4"><button class="btn btn-outline">Xuất báo cáo toàn khoa</button></div></div></div></div></div> <div><input type="radio" name="my_tabs" id="tab-intern" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-6"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Xác nhận</h2> <label for="my-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex items-center justify-between w-full"><div class="flex items-center gap-2"><button class="btn btn-primary"${attr("disabled", selectedNewInternIds.length === 0, true)}>Xác nhận</button> <button class="btn btn-error"${attr("disabled", selectedNewInternIds.length === 0, true)}>Từ chối</button></div> <div class="flex items-center"><div class="badge badge-primary">Đã chọn ${escape_html(selectedNewInternIds.length)}</div></div></div> `);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="overflow-x-auto mt-4"><table class="table"><thead><tr><th class="w-8"><input type="checkbox" class="checkbox"${attr("checked", selectedNewInternIds.length === newInterns.length && newInterns.length > 0, true)} aria-label="Chọn tất cả"/></th><th>Sinh viên</th><th>Khoa</th><th>Đơn vị</th><th>Vị trí</th></tr></thead><tbody><!--[-->`);
  for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
    let p = each_array_3[$$index_3];
    $$payload.out.push(`<tr><td><input type="checkbox" class="checkbox"${attr("checked", selectedNewInternIds.includes(p.studentCode), true)}${attr("aria-label", `Chọn ${p.fullName}`)}/></td><td><div class="flex items-center gap-3"><div><div class="font-medium">${escape_html(p.fullName)}</div> <div class="text-sm opacity-70">${escape_html(p.studentCode)}</div></div></div></td><td>${escape_html(p.faculty)}</td><td>${escape_html(p.department)}</td><td>${escape_html(p.position)}</td></tr>`);
  }
  $$payload.out.push(`<!--]--></tbody></table></div></div></div></div></div></div> <div class="drawer-side"><label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label> <ul class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col"><li><label for="tab-dashboard" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"></path></svg> Tổng quan</label></li> <li><label for="tab-process" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg> Tác vụ</label></li> <li><label for="tab-intern" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15M4.5 12h15"></path></svg> Xác nhận</label></li> <li class="mt-auto"><button type="button" class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 
                           01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"></path></svg> Đăng xuất</button></li></ul></div></div>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
