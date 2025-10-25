import type { PageServerLoad } from "./$types";
import { redirect } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ parent }) => {
    const layoutData = await parent();
    if (layoutData.role === "sinhvien") throw redirect(302, "/sinh-vien")
    else if (layoutData.role === "donvi") throw redirect(302, "/don-vi");
    else if(layoutData.role === "khoa") throw redirect(302, "/khoa");
    else if(layoutData.role === "admin") throw redirect(302, "/admin");
}
