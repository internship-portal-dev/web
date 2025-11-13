import { y as push, _ as ensure_array_like, Z as attr, $ as maybe_selected, W as escape_html, A as pop } from './index2-DuiqWd8C.js';
import './state.svelte-BvvPi095.js';
import './hooks.client-B2lSNiBG.js';
import 'axios';
import './shared-server-Ff-6P71p.js';

function _page($$payload, $$props) {
  push();
  let searchKeyword = "";
  let searchFacultyKeyword = "";
  let selectedFaculty = "all";
  let newDepartmentName = "";
  let newDepartmentFaculty = "";
  let newFacultyName = "";
  let departments = [
    {
      id: "1",
      name: "Phòng Công nghệ thông tin",
      faculty: "Khoa CNTT"
    },
    {
      id: "2",
      name: "Phòng Nghiên cứu và Phát triển",
      faculty: "Khoa CNTT"
    },
    { id: "3", name: "Phòng Kế toán", faculty: "Khoa Kinh tế" }
  ];
  let faculties = [
    { id: "1", name: "Khoa CNTT" },
    { id: "2", name: "Khoa Kinh tế" },
    { id: "3", name: "Khoa Ngoại ngữ" }
  ];
  let departmentPage = 1;
  let facultyPage = 1;
  const itemsPerPage = 10;
  let filteredDepartments = departments.filter((d) => d.name.toLowerCase().includes(searchKeyword.toLowerCase()));
  let filteredFaculties = faculties.filter((f) => f.name.toLowerCase().includes(searchFacultyKeyword.toLowerCase()));
  let paginatedDepartments = filteredDepartments.slice((departmentPage - 1) * itemsPerPage, departmentPage * itemsPerPage);
  let paginatedFaculties = filteredFaculties.slice((facultyPage - 1) * itemsPerPage, facultyPage * itemsPerPage);
  let totalDepartmentPages = Math.ceil(filteredDepartments.length / itemsPerPage);
  let totalFacultyPages = Math.ceil(filteredFaculties.length / itemsPerPage);
  const each_array = ensure_array_like(faculties);
  const each_array_1 = ensure_array_like(paginatedDepartments);
  const each_array_2 = ensure_array_like(paginatedFaculties);
  const each_array_3 = ensure_array_like(faculties);
  $$payload.out.push(`<div class="drawer lg:drawer-open"><input id="admin-drawer" type="checkbox" class="drawer-toggle"/> <div class="drawer-content"><div><input type="radio" name="admin_tabs" id="tab-account" class="peer hidden" checked/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Tác vụ</h2> <label for="admin-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="grid grid-cols-1 gap-4"><button class="btn btn-outline">Thêm tài khoản</button></div></div></div></div></div> <div><input type="radio" name="admin_tabs" id="tab-donvi" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Đơn vị</h2> <label for="admin-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex flex-col gap-4"><div class="grid grid-cols-1 md:grid-cols-3 gap-3"><div class="form-control"><label class="input input-bordered flex items-center gap-2 w-full"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 opacity-70"><path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z" clip-rule="evenodd"></path></svg> <input type="text" class="grow" placeholder="Tìm kiếm đơn vị"${attr("value", searchKeyword)}/></label></div> <div class="form-control"><select class="select select-bordered w-full">`);
  $$payload.select_value = selectedFaculty;
  $$payload.out.push(`<option value="all"${maybe_selected($$payload, "all")}>Khoa: Tất cả</option><!--[-->`);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let faculty = each_array[$$index];
    $$payload.out.push(`<option${attr("value", faculty.name)}${maybe_selected($$payload, faculty.name)}>${escape_html(faculty.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div> <div class="form-control"><button class="btn btn-primary w-full"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Thêm đơn vị</button></div></div> <div class="overflow-x-auto"><table class="table"><thead><tr><th>Tên đơn vị</th><th>Khoa</th><th>Hành động</th></tr></thead><tbody><!--[-->`);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let dept = each_array_1[$$index_1];
    $$payload.out.push(`<tr><td>${escape_html(dept.name)}</td><td>${escape_html(dept.faculty)}</td><td><button class="btn btn-ghost btn-sm text-red-500 hover:text-red-700" aria-label="Xóa đơn vị"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></td></tr>`);
  }
  $$payload.out.push(`<!--]--></tbody></table> `);
  if (totalDepartmentPages > 1) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="flex justify-center items-center gap-2 mt-4"><button class="btn btn-sm"${attr("disabled", departmentPage === 1, true)}>«</button> <span>${escape_html(departmentPage)} / ${escape_html(totalDepartmentPages)}</span> <button class="btn btn-sm"${attr("disabled", departmentPage === totalDepartmentPages, true)}>»</button></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div></div></div></div></div></div> <div><input type="radio" name="admin_tabs" id="tab-khoa" class="peer hidden"/> <div class="peer-checked:flex hidden flex-col p-4 gap-4"><div class="flex items-center justify-between lg:hidden"><h2 class="text-base font-semibold">Khoa</h2> <label for="admin-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></label></div> <div class="card bg-base-100 shadow"><div class="card-body"><div class="flex flex-col gap-4"><div class="grid grid-cols-1 md:grid-cols-4 gap-3"><div class="form-control"><label class="input input-bordered flex items-center gap-2 w-full"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 opacity-70"><path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z" clip-rule="evenodd"></path></svg> <input type="text" class="grow" placeholder="Tìm kiếm khoa"${attr("value", searchFacultyKeyword)}/></label></div> <div class="form-control"><button class="btn btn-primary w-full"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Thêm khoa</button></div></div> <div class="overflow-x-auto"><table class="table"><thead><tr><th>Tên khoa</th><th>Hành động</th></tr></thead><tbody><!--[-->`);
  for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
    let faculty = each_array_2[$$index_2];
    $$payload.out.push(`<tr><td>${escape_html(faculty.name)}</td><td><button class="btn btn-ghost btn-sm text-red-500 hover:text-red-700" aria-label="Xóa khoa"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></td></tr>`);
  }
  $$payload.out.push(`<!--]--></tbody></table> `);
  if (totalFacultyPages > 1) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="flex justify-center items-center gap-2 mt-4"><button class="btn btn-sm"${attr("disabled", facultyPage === 1, true)}>«</button> <span>${escape_html(facultyPage)} / ${escape_html(totalFacultyPages)}</span> <button class="btn btn-sm"${attr("disabled", facultyPage === totalFacultyPages, true)}>»</button></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div></div></div></div></div></div></div> <div class="drawer-side"><label for="admin-drawer" class="drawer-overlay"></label> <ul class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col"><li><label for="tab-account" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg> Tác vụ</label></li> <li><label for="tab-donvi" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg> Đơn vị</label></li> <li><label for="tab-khoa" class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"></path></svg> Khoa</label></li> <li class="mt-auto"><button type="button" class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"></path></svg> Đăng xuất</button></li></ul></div></div> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Thêm đơn vị mới</h3> <div class="flex flex-col gap-4"><div class="form-control w-full"><label class="label" for="department-name"><span class="label-text">Tên đơn vị</span></label> <input id="department-name" type="text" class="input input-bordered w-full" placeholder="Nhập tên đơn vị"${attr("value", newDepartmentName)}/></div> <div class="form-control w-full"><label class="label" for="department-faculty"><span class="label-text">Khoa</span></label> <select id="department-faculty" class="select select-bordered w-full">`);
  $$payload.select_value = newDepartmentFaculty;
  $$payload.out.push(`<option disabled selected value=""${maybe_selected($$payload, "")}>Chọn khoa</option><!--[-->`);
  for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
    let faculty = each_array_3[$$index_3];
    $$payload.out.push(`<option${attr("value", faculty.name)}${maybe_selected($$payload, faculty.name)}>${escape_html(faculty.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div></div> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary">Thêm</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog> <dialog class="modal"><div class="modal-box"><h3 class="font-bold text-lg mb-4">Thêm khoa mới</h3> <div class="flex flex-col gap-4"><div class="form-control w-full"><label class="label" for="faculty-name"><span class="label-text">Tên khoa</span></label> <input id="faculty-name" type="text" class="input input-bordered w-full" placeholder="Nhập tên khoa"${attr("value", newFacultyName)}/></div></div> <div class="modal-action"><form method="dialog"><div class="flex gap-2"><button class="btn">Hủy</button> <button type="button" class="btn btn-primary">Thêm</button></div></form></div></div> <form method="dialog" class="modal-backdrop"><button>Đóng</button></form></dialog>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-CeqCazLl.js.map
