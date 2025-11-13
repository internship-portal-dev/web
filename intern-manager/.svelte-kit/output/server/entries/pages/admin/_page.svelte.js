import { d as ensure_array_like, e as escape_html, b as store_get, c as attr, m as maybe_selected, u as unsubscribe_stores, a as pop, p as push } from "../../../chunks/index2.js";
import { c as apiSuccessFalse } from "../../../chunks/clientFetch.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "../../../chunks/state.svelte.js";
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let { data } = $$props;
  let newDepartmentName = "";
  let newDepartmentFaculty = null;
  let newFacultyName = "";
  let isAddFacultyValid = newFacultyName.trim() !== "";
  let newAccountFullName = "";
  let newAccountLecturerCode = "";
  let newAccountPhoneNumber = "";
  let newAccountSelectedFaculty = null;
  let newAccountSelectedDepartment = null;
  let departments = data.departments;
  let faculties = data.faculties;
  let availableDepartmentsForAccount = departments.filter((d) => d.idFaculty === newAccountSelectedFaculty || d.idFaculty === null);
  const each_array_1 = ensure_array_like(faculties);
  const each_array_3 = ensure_array_like(faculties);
  const each_array_4 = ensure_array_like(availableDepartmentsForAccount);
  $$payload.out.push(`<div class="drawer lg:drawer-open"><input id="admin-drawer" type="checkbox" class="drawer-toggle"/> <div class="drawer-content"><div><input type="radio" name="admin_tabs" id="tab-account" class="peer hidden" checked/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tác vụ</h2> <label for="admin-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="grid grid-cols-1 gap-4"><button class="btn btn-outline">Thêm tài khoản</button></div></div></div></div></div> <div><input type="radio" name="admin_tabs" id="tab-tonghop" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tổng hợp</h2> <label for="admin-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex flex-col gap-4"><div class="grid grid-cols-1 md:grid-cols-2 gap-3"><div class="form-control"><button class="btn btn-primary w-full"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Thêm đơn vị</button></div> <div class="form-control"><button class="btn btn-primary w-full"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Thêm khoa</button></div></div> <div class="overflow-x-auto"><table class="table"><thead><tr><th>Khoa</th><th>Tên đơn vị</th><th>Hành động</th></tr></thead><tbody>`);
  if (departments.length === 0) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<tr><td colspan="3" class="text-center">Chưa có dữ liệu</td></tr>`);
  } else {
    $$payload.out.push("<!--[!-->");
    const each_array = ensure_array_like(departments);
    $$payload.out.push(`<!--[-->`);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let department = each_array[$$index];
      $$payload.out.push(`<tr><td>`);
      if (department.idFaculty) {
        $$payload.out.push("<!--[-->");
        $$payload.out.push(`${escape_html(faculties.find((f) => f.id === department.idFaculty)?.name || "")}`);
      } else {
        $$payload.out.push("<!--[!-->");
      }
      $$payload.out.push(`<!--]--></td><td>${escape_html(department.name)}</td><td><button class="btn btn-sm btn-ghost">Sửa</button> <button class="btn btn-sm btn-ghost text-error">Xóa</button></td></tr>`);
    }
    $$payload.out.push(`<!--]-->`);
  }
  $$payload.out.push(`<!--]--></tbody></table></div></div></div></div></div></div></div> <div class="drawer-side"><label for="admin-drawer" class="drawer-overlay"></label> <ul class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col"><li><label for="tab-account" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg> Tác vụ</label></li> <li><label for="tab-tonghop" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg> Tổng hợp</label></li> <li class="mt-auto"><button type="button" class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"></path></svg> Đăng xuất</button></li></ul></div></div> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Thêm đơn vị mới</h3> `);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="flex flex-col gap-4"><label class="floating-label w-full"><span>Tên đơn vị <span class="text-red-500">*</span></span> <input type="text" class="input input-bordered w-full" placeholder="Nhập tên đơn vị"${attr("value", newDepartmentName)}/></label> <label class="floating-label w-full"><span>Khoa</span> <select class="select select-bordered w-full">`);
  $$payload.select_value = newDepartmentFaculty;
  $$payload.out.push(`<option${attr("value", null)}${maybe_selected($$payload, null)}>Không thuộc khoa nào</option><!--[-->`);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let faculty = each_array_1[$$index_1];
    $$payload.out.push(`<option${attr("value", faculty.id)}${maybe_selected($$payload, faculty.id)}>${escape_html(faculty.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label></div> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary"${attr("disabled", !isAddFacultyValid, true)}>Thêm</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Thêm khoa mới</h3> `);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="flex flex-col gap-4"><label class="floating-label w-full"><span>Tên khoa <span class="text-red-500">*</span></span> <input type="text" class="input input-bordered w-full" placeholder="Nhập tên khoa"${attr("value", newFacultyName)}/></label></div> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary"${attr("disabled", true, true)}>Thêm</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Sửa đơn vị</h3> `);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary"${attr("disabled", true, true)}>Lưu</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Sửa khoa</h3> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary"${attr("disabled", true, true)}>Lưu</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Xác nhận xóa đơn vị</h3> `);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-error">Xóa</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Xác nhận xóa khoa</h3> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-error">Xóa</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg">Thêm tài khoản giảng viên</h3> `);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="flex flex-col gap-4"><div class="w-full"><label class="floating-label w-full"><span>Họ và tên <span class="text-red-500">*</span></span> <input type="text" class="input input-bordered w-full" placeholder="Nhập họ và tên đầy đủ"${attr("value", newAccountFullName)} required/></label> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> <div class="w-full"><label class="floating-label w-full"><span>Mã giảng viên <span class="text-red-500">*</span></span> <input type="text" class="input input-bordered w-full" placeholder="Nhập mã giảng viên"${attr("value", newAccountLecturerCode)} required/></label> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> <div class="w-full"><label class="floating-label w-full"><span>Số điện thoại <span class="text-red-500">*</span></span> <input type="text" class="input input-bordered w-full" placeholder="Nhập số điện thoại"${attr("value", newAccountPhoneNumber)} required/></label> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> <label class="floating-label w-full"><span>Khoa <span class="text-red-500">*</span></span> <select class="select select-bordered w-full" required>`);
  $$payload.select_value = newAccountSelectedFaculty;
  $$payload.out.push(`<option${attr("value", null)}${maybe_selected($$payload, null)}>Chọn khoa</option><!--[-->`);
  for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
    let faculty = each_array_3[$$index_3];
    $$payload.out.push(`<option${attr("value", faculty.id)}${maybe_selected($$payload, faculty.id)}>${escape_html(faculty.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label> <label class="floating-label w-full"><span>Đơn vị <span class="text-red-500">*</span></span> <select class="select select-bordered w-full" required>`);
  $$payload.select_value = newAccountSelectedDepartment;
  $$payload.out.push(`<option${attr("value", null)}${maybe_selected($$payload, null)}>Chọn đơn vị</option><!--[-->`);
  for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
    let department = each_array_4[$$index_4];
    $$payload.out.push(`<option${attr("value", department.id)}${maybe_selected($$payload, department.id)}>${escape_html(department.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label></div> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary"${attr("disabled", true, true)}>Thêm</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
