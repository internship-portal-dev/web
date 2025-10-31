import type { PageServerLoad } from "./$types";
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

export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.accessToken) return { success: false };
    
    const limit = env.PUBLIC_VITE_LIMIT_PAGINATION;
    const response = await locals.serverFetch.get<Response>(
        `/department/get-detail-intern?limit=${limit}&type=donvi`,
        { token: locals.accessToken }
    );

    if(response.success && response.data) {
       return response.data;
    }

    return { 
        error: response.message || 'Error loading data',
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