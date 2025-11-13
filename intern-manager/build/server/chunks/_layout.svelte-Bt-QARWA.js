import { y as push, A as pop, V as store_get, W as escape_html, X as unsubscribe_stores } from './index2-DuiqWd8C.js';
import './state.svelte-BvvPi095.js';
import { a as apiErrorMessStore, b as apiSuccessTrue } from './hooks.client-B2lSNiBG.js';
import 'axios';
import './shared-server-Ff-6P71p.js';

function ModalErrorAPI($$payload, $$props) {
  push();
  var $$store_subs;
  if (store_get($$store_subs ??= {}, "$apiErrorMessStore", apiErrorMessStore)?.mess) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<dialog id="modalAPIError" class="modal"><div class="modal-box"><h3 class="text-lg font-bold">${escape_html(store_get($$store_subs ??= {}, "$apiErrorMessStore", apiErrorMessStore)?.mess)}</h3> <div class="modal-action"><form method="dialog"><button class="btn">Đã hiểu</button></form></div></div></dialog>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]-->`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
function Loading($$payload, $$props) {
  push();
  $$payload.out.push(`<dialog class="modal modal-backdrop-none !bg-transparent"><div class="flex gap-4"><span class="loading loading-spinner text-primary"></span> <span class="loading loading-spinner text-secondary"></span> <span class="loading loading-spinner text-accent"></span> <span class="loading loading-spinner text-neutral"></span> <span class="loading loading-spinner text-info"></span> <span class="loading loading-spinner text-success"></span> <span class="loading loading-spinner text-warning"></span> <span class="loading loading-spinner text-error"></span></div></dialog>`);
  pop();
}
function NotiSuccess($$payload, $$props) {
  push();
  var $$store_subs;
  if (store_get($$store_subs ??= {}, "$apiSuccessTrue", apiSuccessTrue)) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none"><div role="alert" class="alert alert-success pointer-events-auto shadow-lg max-w-md"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> <span>${escape_html(store_get($$store_subs ??= {}, "$apiSuccessTrue", apiSuccessTrue))}</span></div></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]-->`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}
function _layout($$payload, $$props) {
  push();
  let { children, data } = $$props;
  children($$payload);
  $$payload.out.push(`<!----> `);
  ModalErrorAPI($$payload);
  $$payload.out.push(`<!----> `);
  Loading($$payload);
  $$payload.out.push(`<!----> `);
  NotiSuccess($$payload);
  $$payload.out.push(`<!---->`);
  pop();
}

export { _layout as default };
//# sourceMappingURL=_layout.svelte-Bt-QARWA.js.map
