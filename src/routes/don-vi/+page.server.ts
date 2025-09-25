import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

type Student = {
    id: string;
    fullName: string;
    avatar: string;
    hoursTotals: number;
    hoursThisMonth: number;
    faculty: string;
    status: string;
  }
  
export const load: PageServerLoad = async ({cookies}) => {
    const rfCookie = cookies.get("mjdwuw");
    if (!rfCookie) {
        return { success: false }
    }
    const response = await baseCallAPI.post<BaseResponse<Student[]>>("/a/a",{},
        { headers: { Cookie: `mjdwuw=${rfCookie}` } });
    if(response.data.success){
        return { students: response.data.data || [] };
    }
    return { students: [] };
}