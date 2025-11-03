import type { PageLoad } from "./$types";
import { env } from "$env/dynamic/public";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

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

export const load: PageLoad = async () => {
    try {
        const limit = env.PUBLIC_VITE_LIMIT_PAGINATION;
        const response = await baseCallAPI.get<BaseResponse<Response>>(
            `department/get-detail-intern?limit=${limit}&type=donvi`
        );

        if(response.data.success && response.data.data) {
            return response.data.data;
        }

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
    } catch (error) {
        return { 
            error: "Không thể tải thông tin đơn vị",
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
}
