import { b as store_get, e as escape_html, c as attr, u as unsubscribe_stores, a as pop, p as push } from "../../chunks/index2.js";
import { c as apiSuccessFalse } from "../../chunks/clientFetch.js";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "../../chunks/state.svelte.js";
function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let accountCode = "";
  let pass = "";
  let isFormValid = accountCode.trim() !== "" && pass.trim() !== "";
  $$payload.out.push(`<div class="flex items-center justify-center min-h-screen"><div class="flex flex-col gap-4 w-full max-w-sm">`);
  if (store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-center text-error">${escape_html(store_get($$store_subs ??= {}, "$apiSuccessFalse", apiSuccessFalse))}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <label class="floating-label w-full"><span>Tên đăng nhập</span> <input type="text" placeholder="Tên đăng nhập" class="input input-md w-full"${attr("value", accountCode)}/></label> <label class="floating-label w-full"><span>Mật khẩu</span> <input type="password" placeholder="Mật khẩu" class="input input-md w-full"${attr("value", pass)}/></label> <button class="btn btn-primary"${attr("disabled", !isFormValid, true)}>Đăng nhập</button></div></div>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _page as default
};
