import { y as push, a5 as fallback, _ as ensure_array_like, W as escape_html, Z as attr, a6 as bind_props, A as pop } from './index2-DuiqWd8C.js';

function StudentIdGroup($$payload, $$props) {
  push();
  let studentIds = fallback($$props["studentIds"], () => [""], true);
  let placeholder = fallback($$props["placeholder"], "");
  let label = fallback($$props["label"], "");
  let maxLength = fallback($$props["maxLength"], 9);
  let required = fallback($$props["required"], true);
  const each_array = ensure_array_like(studentIds);
  $$payload.out.push(`<div class="form-control"><div class="space-y-2"><!--[-->`);
  for (let index = 0, $$length = each_array.length; index < $$length; index++) {
    each_array[index];
    $$payload.out.push(`<div class="flex"><label class="floating-label w-full block"><span>${escape_html(label)}</span> <input type="text" inputmode="numeric"${attr("placeholder", placeholder)} class="input input-bordered w-full"${attr("value", studentIds[index])}${attr("maxlength", maxLength)}${attr("required", required, true)}/></label> `);
    if (studentIds.length > 1) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<button type="button" class="btn btn-square btn-outline btn-error" aria-label="Xóa"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--></div>`);
  }
  $$payload.out.push(`<!--]--></div></div>`);
  bind_props($$props, { studentIds, placeholder, label, maxLength, required });
  pop();
}

export { StudentIdGroup as S };
//# sourceMappingURL=StudentIdGroup-Doze0uK8.js.map
