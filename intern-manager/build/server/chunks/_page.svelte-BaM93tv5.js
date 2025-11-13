import { y as push, a0 as copy_payload, a1 as assign_payload, A as pop, _ as ensure_array_like, W as escape_html, Z as attr, $ as maybe_selected, a2 as attr_class, a3 as stringify, a4 as valueless_option } from './index2-DuiqWd8C.js';
import './state.svelte-BvvPi095.js';
import { S as StudentIdGroup } from './StudentIdGroup-Doze0uK8.js';
import './hooks.client-B2lSNiBG.js';
import 'axios';
import './shared-server-Ff-6P71p.js';

function _page($$payload, $$props) {
  push();
  let { data } = $$props;
  let keywordSearch = "";
  let selectedBatch = "all";
  let selectedStatus = "all";
  let selectedPosition = "all";
  let supervisorStudentIds = [""];
  let newInterns = [];
  let selectedNewInternIds = [];
  const filteredInterns = (() => {
    return data.students?.filter((i) => {
      const matchKeyword = i.fullName.toLowerCase().includes(keywordSearch.toLowerCase()) || i.studentCode.toLowerCase().includes(keywordSearch.toLowerCase());
      const matchBatch = selectedBatch === "all";
      const matchStatus = selectedStatus === "all";
      const matchPosition = selectedPosition === "all";
      return matchKeyword && matchBatch && matchStatus && matchPosition;
    });
  })();
  const isBtnAddAccount = supervisorStudentIds.length > 1;
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    const each_array = ensure_array_like(Array.from(new Set(data.students?.map((s) => s.position))));
    const each_array_1 = ensure_array_like(filteredInterns);
    const each_array_2 = ensure_array_like(data.students);
    const each_array_3 = ensure_array_like(newInterns);
    const each_array_4 = ensure_array_like(Array(8));
    $$payload2.out.push(`<div class="drawer lg:drawer-open"><input id="donvi-drawer" type="checkbox" class="drawer-toggle"/> <div class="drawer-content"><div><input type="radio" name="my_tabs" id="tab-dashboard" class="peer hidden" checked/> <div class="peer-checked:flex hidden flex-col p-4 gap-6"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tổng quan</h2> <label for="donvi-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="flex flex-col lg:flex-row gap-4"><div class="stats shadow w-full"><div class="stat"><div class="stat-title">Tổng số thực tập sinh</div> <div class="stat-value">${escape_html((data.statusActive ?? 0) + (data.statusPause ?? 0))}</div></div> <div class="stat"><div class="stat-title">Đang thực tập</div> <div class="stat-value text-success">${escape_html(data.statusActive)}</div></div> <div class="stat"><div class="stat-title">Tạm ngừng</div> <div class="stat-value text-warning">${escape_html(data.statusPause)}</div></div></div></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex flex-col gap-3"><div class="grid grid-cols-1 md:grid-cols-4 gap-3"><div class="form-control"><label class="input input-bordered flex items-center gap-2 w-full"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 opacity-70"><path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z" clip-rule="evenodd"></path></svg> <input${attr("value", keywordSearch)} aria-label="Tìm kiếm thực tập sinh" type="text" class="grow" placeholder="Tìm theo tên / MSSV"/></label></div> <div class="form-control"><select class="select select-bordered">`);
    $$payload2.select_value = selectedStatus;
    $$payload2.out.push(`<option value="all"${maybe_selected($$payload2, "all")}>Trạng thái: Tất cả</option><option value="active"${maybe_selected($$payload2, "active")}>Đang thực tập</option><option value="paused"${maybe_selected($$payload2, "paused")}>Tạm ngưng</option>`);
    $$payload2.select_value = void 0;
    $$payload2.out.push(`</select></div> <div class="form-control"><select class="select select-bordered">`);
    $$payload2.select_value = selectedPosition;
    $$payload2.out.push(`<option value="all"${maybe_selected($$payload2, "all")}>Vị trí: Tất cả</option><!--[-->`);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let i = each_array[$$index];
      $$payload2.out.push(`<option${attr("value", i)}${maybe_selected($$payload2, i)}>${escape_html(i)}</option>`);
    }
    $$payload2.out.push(`<!--]-->`);
    $$payload2.select_value = void 0;
    $$payload2.out.push(`</select></div></div></div> <div class="overflow-x-auto"><table class="table"><thead><tr><th>Tên</th><th>MSSV</th><th>Lớp</th><th>Số điện thoại</th><th>Email</th><th>CCCD</th><th>Lần đầu</th><th>Khoa</th><th>Đơn vị</th><th>Vị trí</th><th>Trạng thái</th><th class="text-right">Hành động</th></tr></thead><tbody><!--[-->`);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let i = each_array_1[$$index_1];
      $$payload2.out.push(`<tr><td><div class="flex items-center gap-3"><div><div class="font-medium">${escape_html(i.fullName)}</div> <div class="text-sm opacity-70">Tổng: ${escape_html(i.hoursTotals)}</div></div></div></td><td>${escape_html(i.studentCode)}</td><td>${escape_html(i.class)}</td><td>${escape_html(i.phoneNumber)}</td><td>${escape_html(i.email)}</td><td>${escape_html(i.idCard)}</td><td>${escape_html(i.isFirst)}</td><td>${escape_html(i.faculty)}</td><td>${escape_html(i.department)}</td><td>${escape_html(i.position)}</td><td><div${attr_class(`badge ${stringify(i.status === "active" ? "badge-success" : "badge-warning")} whitespace-nowrap`)}>${escape_html(i.status)}</div></td><td><div class="flex justify-end gap-2"><div class="tooltip" data-tip="hoàn thành sớm"><button class="btn btn-outline btn-xs" aria-label="hoàn thành sớm"><svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg></button></div> <div class="tooltip" data-tip="chấm giờ"><button class="btn btn-outline btn-xs" aria-label="Chấm giờ"><svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></button></div></div></td></tr>`);
    }
    $$payload2.out.push(`<!--]--></tbody></table></div></div></div> <div class="flex justify-center"><div class="join"><button class="join-item btn">«</button> <button class="join-item btn">Page 22</button> <button class="join-item btn">»</button></div></div></div> <div class="peer-checked:hidden hidden"></div></div> <div><input type="radio" name="my_tabs" id="tab-process" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tác vụ</h2> <label for="donvi-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><button class="btn btn-outline">Xuất danh sách thực tập sinh</button> <button class="btn btn-outline">Thêm tài khoản giám sát</button></div></div></div> <div class="card bg-base-100 shadow"><div class="card-body"><h2 class="card-title">Chấm giờ theo ngày</h2> <div class="flex flex-col md:flex-row md:items-end gap-4"><div class="form-control"><label class="label" for="daily-date"><span class="label-text">Chọn ngày</span></label> <input id="daily-date" type="date" class="input input-bordered"${attr("max", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))}${attr("value", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))}/></div> <button class="btn btn-primary">Xuất danh sách</button></div> <div class="mt-4 overflow-x-auto"><table class="table"><thead><tr><th>Tên</th><th>MSSV</th><th>Giờ trong ngày</th></tr></thead><tbody><!--[-->`);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let i = each_array_2[$$index_2];
      $$payload2.out.push(`<tr><td>${escape_html(i.fullName)}</td><td>${escape_html(i.studentCode)}</td><td><select class="select select-bordered select-sm w-32" aria-label="Giờ"><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`1h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`2h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`3h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`4h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`5h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`6h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`7h`);
      });
      $$payload2.out.push(`</option><option>`);
      valueless_option($$payload2, () => {
        $$payload2.out.push(`8h`);
      });
      $$payload2.out.push(`</option></select></td></tr>`);
    }
    $$payload2.out.push(`<!--]--></tbody></table></div> <div class="card-actions justify-end"><button class="btn btn-primary">Lưu chấm giờ</button></div></div></div></div></div> <div><input type="radio" name="my_tabs" id="tab-intern" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-6"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tiếp nhận</h2> <label for="donvi-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex items-center justify-between w-full"><div class="flex items-center gap-2"><button class="btn btn-primary">Tiếp nhận</button> <button class="btn btn-error">Từ chối</button></div> <div class="flex items-center"><div class="badge badge-primary">Đã chọn ${escape_html(selectedNewInternIds.length)}</div></div></div> <div class="overflow-x-auto mt-4"><table class="table"><thead><tr><th class="w-8"><input type="checkbox" class="checkbox"${attr("checked", selectedNewInternIds.length === newInterns.length && newInterns.length > 0, true)} aria-label="Chọn tất cả"/></th><th>Sinh viên</th><th>Khoa</th><th>Đơn vị</th><th>Vị trí</th></tr></thead><tbody><!--[-->`);
    for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
      let p = each_array_3[$$index_3];
      $$payload2.out.push(`<tr><td><input type="checkbox" class="checkbox"${attr("checked", selectedNewInternIds.includes(p.studentCode), true)}${attr("aria-label", `Chọn ${p.fullName}`)}/></td><td><div class="flex items-center gap-3"><div><div class="font-medium">${escape_html(p.fullName)}</div> <div class="text-sm opacity-70">${escape_html(p.studentCode)}</div></div></div></td><td>${escape_html(p.faculty)}</td><td>${escape_html(p.department)}</td><td>${escape_html(p.position)}</td></tr>`);
    }
    $$payload2.out.push(`<!--]--></tbody></table></div></div></div></div></div></div> <div class="drawer-side"><label for="donvi-drawer" aria-label="close sidebar" class="drawer-overlay"></label> <ul class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col"><li><label for="tab-dashboard" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"></path></svg> Tổng quan</label></li> <li><label for="tab-process" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg> Tác vụ</label></li> <li><label for="tab-intern" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15M4.5 12h15"></path></svg> Tiếp nhận</label></li> <li class="mt-auto"><button type="button" class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"></path></svg> Đăng xuất</button></li></ul></div></div> <dialog class="modal"><div class="modal-box w-11/12 max-w-xl"><h3 class="font-bold text-lg">Chấm giờ</h3> <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"><div class="form-control"><label class="label" for="tk-date"><span class="label-text">Ngày</span></label> <input id="tk-date" type="date" class="input input-bordered"${attr("max", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))}${attr("value", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))}/></div> <div class="form-control"><label class="label" for="tk-hours"><span class="label-text">Số giờ</span></label> <select id="tk-hours" class="select select-bordered"><!--[-->`);
    for (let idx = 0, $$length = each_array_4.length; idx < $$length; idx++) {
      each_array_4[idx];
      $$payload2.out.push(`<option${attr("value", idx + 1)}${maybe_selected($$payload2, idx + 1)}>${escape_html(idx + 1)} giờ</option>`);
    }
    $$payload2.out.push(`<!--]--></select></div></div> <div class="modal-action"><button class="btn btn-primary">Lưu</button> <form method="dialog"><button class="btn">Hủy</button></form></div></div></dialog> <dialog class="modal"><div class="modal-box w-11/12 max-w-xl"><h3 class="font-bold text-lg">Thêm tài khoản giám sát</h3> <div class="mt-4 grid grid-cols-1">`);
    StudentIdGroup($$payload2, {
      label: "mã sinh viên giám sát",
      placeholder: "mã sinh viên giám sát",
      get studentIds() {
        return supervisorStudentIds;
      },
      set studentIds($$value) {
        supervisorStudentIds = $$value;
        $$settled = false;
      }
    });
    $$payload2.out.push(`<!----></div> <div class="modal-action"><button class="btn btn-primary"${attr("disabled", !isBtnAddAccount, true)}>Tạo tài khoản</button> <form method="dialog"><button class="btn">Hủy</button></form></div></div></dialog>`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-BaM93tv5.js.map
