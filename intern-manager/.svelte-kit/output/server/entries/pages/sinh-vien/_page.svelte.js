import { f as copy_payload, h as assign_payload, a as pop, p as push, d as ensure_array_like, e as escape_html, c as attr, b as store_get, u as unsubscribe_stores } from "../../../chunks/index2.js";
import { c as apiSuccessFalse } from "../../../chunks/clientFetch.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "../../../chunks/state.svelte.js";
import { S as StudentIdGroup } from "../../../chunks/StudentIdGroup.js";
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let { data } = $$props;
  let studentIds = [""];
  let seminarForm = { title: "", note: "", date: "" };
  let changePasswordForm = { oldPassword: "", newPassword: "", confirmPassword: "" };
  let isPasswordFormValid = changePasswordForm.oldPassword.trim().length >= 1 && changePasswordForm.newPassword.trim().length >= 1 && changePasswordForm.confirmPassword.trim().length >= 1 && changePasswordForm.newPassword === changePasswordForm.confirmPassword;
  const formatDate = (dateOld) => {
    const date = new Date(dateOld);
    return date.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit" });
  };
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    const each_array_2 = ensure_array_like(data.report ?? []);
    $$payload2.out.push(`<div class="p-4 space-y-6"><div class="flex flex-col gap-4 lg:flex-row"><div class="stats stats-vertical lg:stats-horizontal shadow w-full"><div class="stat"><div class="stat-title">Tổng giờ đã thực tập</div> <div class="stat-value">${escape_html(data.hoursTotals)}</div> <div class="stat-desc">còn ${escape_html(Math.max(0, 700 - (data.hoursTotals || 0)))} giờ</div></div> <div class="stat"><div class="stat-title">Tháng này</div> <div class="stat-value">${escape_html(data.hoursTotals)}</div> <div class="stat-desc">Giờ</div></div> <div class="stat"><div class="stat-title">Số ngày đã đi</div> <div class="stat-value">${escape_html(data.daysTotals)}</div> <div class="stat-desc">Trong 6 tháng gần nhất</div></div></div> <div class="card bg-base-100 shadow w-full"><div class="card-body"><div class="flex items-center justify-between"><h2 class="card-title">Trạng thái thực tập</h2> <div class="badge badge-success badge-lg">${escape_html(data.status)}</div></div> <progress class="progress progress-primary w-full"${attr("value", data.hoursTotals)} max="700"></progress> <div class="text-xs text-base-content/60">Hoàn thành: ${escape_html(((data.hoursTotals || 0) / 700 * 100).toFixed(1))}%</div></div></div></div> <div class="grid grid-cols-1 lg:grid-cols-2 gap-4"><div class="card bg-base-100 shadow"><div class="card-body"><h2 class="card-title">Giảng viên hướng dẫn</h2> <div class="flex items-center gap-4"><div><div class="font-semibold">${escape_html(data.advisor?.fullName)}</div> <div class="text-sm text-base-content/70">${escape_html(data.advisor?.faculty)}</div> <div class="text-sm text-base-content/70">${escape_html(data.advisor?.phoneNumber)}</div></div></div></div></div> <div class="card bg-base-100 shadow"><div class="card-body"><h2 class="card-title">Đơn vị thực tập</h2> <div class="flex items-start gap-4"><div class="w-full"><div class="font-semibold">Khoa: ${escape_html(data.faculty)} - ${escape_html(data.department)}</div> <div class="text-sm text-base-content/70">Đợt thực tập: ${escape_html(data.batch)}</div> <div class="text-sm text-base-content/70">Dự án: ${escape_html(data.project)}</div></div></div></div></div></div> <div class="grid grid-cols-1 xl:grid-cols-2 gap-4"><div class="card bg-base-100 shadow"><div class="card-body"><div class="flex items-center justify-between"><h2 class="card-title">Tổng số giờ theo tháng/năm</h2></div> `);
    if (data.monthlySummary) {
      $$payload2.out.push("<!--[-->");
      const each_array = ensure_array_like(data.monthlySummary ?? []);
      $$payload2.out.push(`<div class="overflow-x-auto"><table class="table"><thead><tr><th>Tháng</th><th>Giờ</th></tr></thead><tbody><!--[-->`);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let i = each_array[$$index];
        $$payload2.out.push(`<tr><td>${escape_html(i.month)}</td><td>${escape_html(i.hours)}</td></tr>`);
      }
      $$payload2.out.push(`<!--]--></tbody></table></div>`);
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--></div></div> <div class="card bg-base-100 shadow"><div class="card-body"><h2 class="card-title">Phân bổ theo ngày (tuần gần nhất)</h2> `);
    if (data.timeSheet) {
      $$payload2.out.push("<!--[-->");
      const each_array_1 = ensure_array_like(data.timeSheet ?? []);
      $$payload2.out.push(`<div class="overflow-x-auto"><table class="table"><thead><tr><th>Ngày</th><th>Giờ</th></tr></thead><tbody><!--[-->`);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let i = each_array_1[$$index_1];
        $$payload2.out.push(`<tr><td>${escape_html(formatDate(i.day))}</td><td>${escape_html(i.hours)}</td></tr>`);
      }
      $$payload2.out.push(`<!--]--></tbody></table></div>`);
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--></div></div></div> <div class="card bg-base-100 shadow w-full"><div class="card-body w-full"><h2 class="card-title">Lịch sử báo cáo/ seminar</h2> <div class="grid grid-cols-1 gap-4 w-full"><div class="form-control w-full"><div class="mt-3 w-full"><div class="join join-vertical w-full"><!--[-->`);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let i = each_array_2[$$index_2];
      $$payload2.out.push(`<div class="collapse collapse-arrow join-item border border-base-300"><input type="checkbox"/> <div class="collapse-title text-sm font-medium">${escape_html(i.title)}</div> <div class="collapse-content text-sm">${escape_html(i.note)}</div></div>`);
    }
    $$payload2.out.push(`<!--]--></div></div></div></div></div></div></div> <div class="fab"><div tabindex="0" role="button" class="btn btn-lg btn-circle btn-primary"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"><path fill-rule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" clip-rule="evenodd"></path></svg></div> <div class="fab-close"><span class="btn btn-circle btn-lg btn-error">✕</span></div> <div>Đăng ký seminar <button class="btn btn-lg btn-circle" aria-label="Đăng ký seminar"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"></path></svg></button></div> <div>Đổi mật khẩu <button class="btn btn-lg btn-circle" aria-label="Đổi mật khẩu"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd"></path></svg></button></div> <div>Đăng xuất <button class="btn btn-lg btn-circle" aria-label="Đăng xuất"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"><path fill-rule="evenodd" d="M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6ZM5.78 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 0 1.06l3 3a.75.75 0 0 0 1.06-1.06l-1.72-1.72H15a.75.75 0 0 0 0-1.5H4.06l1.72-1.72a.75.75 0 0 0 0-1.06Z" clip-rule="evenodd"></path></svg></button></div></div> <dialog id="my_modal_1" class="modal"><div class="modal-box"><h3 class="text-lg font-bold">Đăng ký seminar</h3> `);
    if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
      $$payload2.out.push("<!--[-->");
      $$payload2.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--> <div class="mt-2 space-y-4"><label class="floating-label w-full block"><span>Tên seminar</span> <input type="text" placeholder="Tên seminar (tối thiểu 3 ký tự)" class="input input-md w-full"${attr("value", seminarForm.title)} required/></label> <label class="floating-label w-full block"><span>Ghi chú</span> <textarea placeholder="Ghi chú về seminar" class="textarea textarea-bordered w-full" rows="3" required>`);
    const $$body = escape_html(seminarForm.note);
    if ($$body) {
      $$payload2.out.push(`${$$body}`);
    }
    $$payload2.out.push(`</textarea></label> <div class="form-control"><input type="date" class="input input-bordered w-full"${attr("value", seminarForm.date)} required/></div> `);
    StudentIdGroup($$payload2, {
      label: "Mã sinh viên thành viên nhóm (không cần thêm mã của bạn)",
      placeholder: "Mã sinh viên thành viên nhóm",
      get studentIds() {
        return studentIds;
      },
      set studentIds($$value) {
        studentIds = $$value;
        $$settled = false;
      }
    });
    $$payload2.out.push(`<!----></div> <div class="modal-action"><button class="btn btn-primary"${attr("disabled", true, true)}>Gửi</button> <button class="btn">Đóng</button></div></div></dialog> <dialog class="modal"><div class="modal-box"><h3 class="text-lg font-bold">Đổi mật khẩu</h3> `);
    if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
      $$payload2.out.push("<!--[-->");
      $$payload2.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--> <div class="mt-4 space-y-4"><label class="floating-label w-full block"><span>Mật khẩu hiện tại</span> <input type="password" placeholder="Nhập mật khẩu hiện tại" class="input input-md w-full"${attr("value", changePasswordForm.oldPassword)} required/></label> <label class="floating-label w-full block"><span>Mật khẩu mới</span> <input type="password" placeholder="Nhập mật khẩu mới" class="input input-md w-full"${attr("value", changePasswordForm.newPassword)} required/></label> <label class="floating-label w-full block"><span>Xác nhận mật khẩu mới</span> <input type="password" placeholder="Nhập lại mật khẩu mới" class="input input-md w-full"${attr("value", changePasswordForm.confirmPassword)} required/></label> `);
    {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--></div> <div class="modal-action"><button class="btn btn-primary"${attr("disabled", !isPasswordFormValid, true)}>Đổi mật khẩu</button> <button class="btn">Hủy</button></div></div></dialog>`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
