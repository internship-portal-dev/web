import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";
import { env } from "$env/dynamic/public";

export type Student = {
  fullName: string;
  studentCode: string;
  class: string;
  phoneNumber: string;
  email: string;
  idCard: string
  isFirst: boolean
  faculty: string;
  department: string;
  position: string;
  batch: string;
  hoursTotals: number;
  hoursThisMonth: number;
  status: "active" | "paused" | "done";
}

type PageInfo = {
  nextCursor: string | null,
  prevCursor: string | null,
  nextPage: boolean,
  prevPage: boolean,
}

type Response = {
  statusActive: number;
  statusPause: number;
  pageInfo: PageInfo,
  students: Student[];
}

export const load: PageServerLoad = async ({cookies}) => {
    const rfCookie = cookies.get("mjdwuw");
    if (!rfCookie) return { success: false };
    
    const limit = env.PUBLIC_VITE_LIMIT_PAGINATION
    const response = await baseCallAPI
    .get<BaseResponse<Response>>(`department/get-dashboard?limit=${limit}`);

    if(response.data.success && response.data.data) return response.data.data;

    return { 
        error: response.data.message,
        statusActive: 0,
        statusPause: 0,
        pageInfo: {
            nextCursor: null,
            prevCursor: null,
            nextPage: false,
            prevPage: false
        },
        students: []
    };
}