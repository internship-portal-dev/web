import { y as push, _ as ensure_array_like, W as escape_html, Z as attr, $ as maybe_selected, A as pop } from './index2-DuiqWd8C.js';
import { p as public_env } from './shared-server-Ff-6P71p.js';
import './state.svelte-BvvPi095.js';
import './hooks.client-B2lSNiBG.js';
import 'axios';

function _page($$payload, $$props) {
  push();
  let { data } = $$props;
  let selectedFacultyId = null;
  let selectedDepartmentId = null;
  let selectedPositionId = null;
  let availableDepartments = [];
  let availablePositions = [];
  let fullName = "";
  let studentId = "";
  let className = "";
  let phoneNumber = "";
  let email = "";
  let idCard = "";
  let isFirst = null;
  const zaloLinks = (public_env.PUBLIC_VITE_GROUP_ZALO_LIST || "").split(",").map((o) => o.trim());
  const each_array = ensure_array_like(zaloLinks);
  const each_array_1 = ensure_array_like(data.faculties);
  const each_array_2 = ensure_array_like(availableDepartments);
  const each_array_3 = ensure_array_like(availablePositions);
  $$payload.out.push(`<div class="bg-base-200 p-4 md:p-8 min-h-screen"><div class="max-w-3xl mx-auto"><div class="card bg-base-100 shadow-xl"><div class="card-body"><h1 class="card-title text-3xl justify-center">ĐĂNG KÝ THỰC TẬP SỚM</h1> <div class="divider"></div> <h2 class="card-title">Mục đích và chuẩn đầu ra học phần thực tập:</h2> <p>Sinh viên xem thông tin chi tiết học phần được cung cấp
					trong học phần Thực tập trên hệ thống LMS của Trường <a class="link link-primary" href="http://learn.lhu.edu.vn" target="_blank">learn.lhu.edu.vn</a></p> <div class="divider"></div> <h2 class="card-title">Đối tượng đăng ký:</h2> <p>sinh viên năm 2 năm 3 hệ chính quy</p> <div class="divider"></div> <h2 class="card-title">Thời gian đăng ký và tiếp nhận đơn vị thực tập</h2> <ul class="list-disc list-inside space-y-2"><li><strong>Từ ngày 01 – 10 hàng tháng (Gọi là Tháng T):</strong> SV đăng ký thông tin theo form này (Sau thời gian này trong
						tháng sinh viên đăng ký sẽ được chuyển sang tháng tiếp theo)</li> <li><strong>Từ ngày 10 - 20:</strong> Khoa gửi thông tin SV đăng
						ký đến các đơn vị thực tập về các đơn vị trong Trường Đại
						học Lạc Hồng.</li> <li><strong>Từ ngày 21 đến cuối tháng:</strong> Khoa thông báo
						danh sách sinh viên được tiếp nhận thực tập tại đơn vị</li></ul> <div class="divider"></div> <h2 class="card-title">Lưu ý:</h2> <ul class="list-disc list-inside space-y-2"><li>Mỗi đợt thực tập sinh viên sẽ được thêm tài khoản vào
						Đợt tương ứng kỳ thực tập trong khóa học Thực tập trên
						hệ thống LMS.</li> <li>Mỗi đợt thực tập sẽ có một group zalo tương ứng để nhận
						thông tin nhanh và trao đổi thông tin.</li> <li>Nếu sinh viên chưa được thêm vào 1 trong 2 nội dung trên
						cần liên hệ Nhân viên Quản lý thực tập của Khoa để được
						thêm tài khoản.</li></ul> <div class="divider"></div> <p class="font-bold">Mọi thắc mắc vui lòng liên hệ email <a class="link link-primary" href="https://mail.google.com/mail/?view=cm&amp;to=cntt.lhu@gmail.com">cntt@lhu.edu.vn</a></p> <p class="font-bold">Join 1 trong ${escape_html(zaloLinks.length)} group zalo để nhận thông tin</p> <ul class="list-disc list-inside font-bold"><!--[-->`);
  for (let o = 0, $$length = each_array.length; o < $$length; o++) {
    let p = each_array[o];
    $$payload.out.push(`<li><a class="link link-primary"${attr("href", p)} target="_blank">CNTT - Thực tập sớm ${escape_html(o + 1)}</a></li>`);
  }
  $$payload.out.push(`<!--]--></ul> <div class="divider"></div> <form method="POST" class="space-y-8 pt-4"><label class="floating-label block"><span class="text-primary">Họ tên</span> <input${attr("value", fullName)} type="text" placeholder="Họ tên" class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"/></label> <label class="floating-label block"><span class="text-primary">MSSV</span> <input${attr("value", studentId)} type="text" placeholder="MSSV" class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"/></label> <label class="floating-label block"><span class="text-primary">Lớp</span> <input${attr("value", className)} type="text" placeholder="Lớp" class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"/></label> <label class="floating-label block"><span class="text-primary">Số điện thoại liên lạc</span> <input${attr("value", phoneNumber)} type="text" placeholder="Số điện thoại liên lạc" class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"/></label> <label class="floating-label block"><span class="text-primary">Email</span> <input${attr("value", email)} type="text" placeholder="Email" class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"/></label> <label class="floating-label block"><span class="text-primary">Căn cước công dân</span> <input${attr("value", idCard)} type="text" placeholder="Căn cước công dân" class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"/></label> <div class="form-control"><span class="label-text font-bold">Lần đăng ký thực tập</span> <div class="flex gap-4 mt-2"><label class="flex cursor-pointer items-center gap-2"><input type="radio" name="radio-4" class="radio radio-primary"${attr("checked", isFirst === true, true)}${attr("value", true)}/> <span>Lần đầu tiên</span></label> <label class="flex cursor-pointer items-center gap-2"><input type="radio" name="radio-4" class="radio radio-primary"${attr("checked", isFirst === false, true)}${attr("value", false)}/> <span>Đã thực tập trước đó</span></label></div></div> <div class="form-control space-y-2"><label class="label" for="faculty-select"><span class="label-text font-bold">Chọn Khoa</span></label> <select id="faculty-select" class="select select-bordered w-full">`);
  $$payload.select_value = selectedFacultyId;
  $$payload.out.push(`<option${attr("value", null)}${maybe_selected($$payload, null)}>-- Chọn khoa --</option><!--[-->`);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let q = each_array_1[$$index_1];
    $$payload.out.push(`<option${attr("value", q.id)}${maybe_selected($$payload, q.id)}>${escape_html(q.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div> <div class="form-control space-y-2"><label class="label" for="department-select"><span class="label-text font-bold">Chọn đơn vị</span></label> <select id="department-select" class="select select-bordered w-full"${attr("disabled", !selectedFacultyId, true)}>`);
  $$payload.select_value = selectedDepartmentId;
  $$payload.out.push(`<option${attr("value", null)}${maybe_selected($$payload, null)}>-- Vui lòng chọn đơn vị --</option><!--[-->`);
  for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
    let i = each_array_2[$$index_2];
    $$payload.out.push(`<option${attr("value", i.id)}${maybe_selected($$payload, i.id)}>${escape_html(i.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div> <div class="form-control space-y-2"><label class="label" for="position-select"><span class="label-text font-bold">Chọn Vị trí</span></label> <select id="position-select" class="select select-bordered w-full"${attr("disabled", !selectedDepartmentId, true)}>`);
  $$payload.select_value = selectedPositionId;
  $$payload.out.push(`<option${attr("value", null)}${maybe_selected($$payload, null)}>-- Vui lòng chọn vị trí --</option><!--[-->`);
  for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
    let p = each_array_3[$$index_3];
    $$payload.out.push(`<option${attr("value", p.id)}${maybe_selected($$payload, p.id)}>${escape_html(p.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div> <div class="form-control mt-6 justify-end flex"><button type="submit" class="btn btn-primary"${attr("disabled", true, true)}>Gửi đơn đăng ký</button></div></form></div></div></div></div>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-JrllzCwp.js.map
