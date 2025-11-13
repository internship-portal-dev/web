import { g as getContext, b as store_get, e as escape_html, u as unsubscribe_stores, a as pop, p as push } from "../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "clsx";
import "../../chunks/state.svelte.js";
const getStores = () => {
  const stores = getContext("__svelte__");
  return {
    /** @type {typeof page} */
    page: {
      subscribe: stores.page.subscribe
    },
    /** @type {typeof navigating} */
    navigating: {
      subscribe: stores.navigating.subscribe
    },
    /** @type {typeof updated} */
    updated: stores.updated
  };
};
const page = {
  subscribe(fn) {
    const store = getStores().page;
    return store.subscribe(fn);
  }
};
function _error($$payload, $$props) {
  push();
  var $$store_subs;
  let errorStatus, errorMessage;
  errorStatus = store_get($$store_subs ??= {}, "$page", page).status;
  errorMessage = store_get($$store_subs ??= {}, "$page", page).error?.message;
  $$payload.out.push(`<div class="hero min-h-screen bg-base-200"><div class="hero-content text-center"><div class="max-w-md">`);
  if (errorStatus === 403) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="text-9xl mb-4">🔒</div>`);
  } else {
    $$payload.out.push("<!--[!-->");
    if (errorStatus === 404) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<div class="text-9xl mb-4">🔍</div>`);
    } else {
      $$payload.out.push("<!--[!-->");
      if (errorStatus >= 500) {
        $$payload.out.push("<!--[-->");
        $$payload.out.push(`<div class="text-9xl mb-4">⚠️</div>`);
      } else {
        $$payload.out.push("<!--[!-->");
        $$payload.out.push(`<h1 class="text-9xl font-bold text-error">${escape_html(errorStatus)}</h1>`);
      }
      $$payload.out.push(`<!--]-->`);
    }
    $$payload.out.push(`<!--]-->`);
  }
  $$payload.out.push(`<!--]--> <h2 class="text-3xl font-bold mb-4">`);
  if (errorStatus === 401) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`Chưa đăng nhập`);
  } else {
    $$payload.out.push("<!--[!-->");
    if (errorStatus === 403) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`Không có quyền truy cập`);
    } else {
      $$payload.out.push("<!--[!-->");
      if (errorStatus === 404) {
        $$payload.out.push("<!--[-->");
        $$payload.out.push(`Không tìm thấy`);
      } else {
        $$payload.out.push("<!--[!-->");
        if (errorStatus >= 500) {
          $$payload.out.push("<!--[-->");
          $$payload.out.push(`Lỗi máy chủ`);
        } else {
          $$payload.out.push("<!--[!-->");
          $$payload.out.push(`Có lỗi xảy ra`);
        }
        $$payload.out.push(`<!--]-->`);
      }
      $$payload.out.push(`<!--]-->`);
    }
    $$payload.out.push(`<!--]-->`);
  }
  $$payload.out.push(`<!--]--></h2> <p class="pb-6 text-base opacity-70">`);
  if (errorStatus === 401) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`Vui lòng đăng nhập để tiếp tục.`);
  } else {
    $$payload.out.push("<!--[!-->");
    if (errorStatus === 403) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`Bạn không có quyền truy cập trang này. Vui lòng đăng nhập với tài khoản có quyền phù hợp.`);
    } else {
      $$payload.out.push("<!--[!-->");
      if (errorStatus === 404) {
        $$payload.out.push("<!--[-->");
        $$payload.out.push(`Trang bạn đang tìm không tồn tại hoặc đã bị xóa.`);
      } else {
        $$payload.out.push("<!--[!-->");
        if (errorStatus >= 500) {
          $$payload.out.push("<!--[-->");
          $$payload.out.push(`Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.`);
        } else {
          $$payload.out.push("<!--[!-->");
          $$payload.out.push(`${escape_html(errorMessage)}`);
        }
        $$payload.out.push(`<!--]-->`);
      }
      $$payload.out.push(`<!--]-->`);
    }
    $$payload.out.push(`<!--]-->`);
  }
  $$payload.out.push(`<!--]--></p> `);
  if (errorMessage && errorStatus !== 401 && errorStatus !== 403 && errorStatus !== 404) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<p class="text-sm text-gray-600 mb-4 p-3 bg-base-300 rounded-lg">${escape_html(errorMessage)}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="flex gap-4 justify-center"><button class="btn btn-ghost"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg> Quay lại trang chủ</button></div></div></div></div>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
export {
  _error as default
};
