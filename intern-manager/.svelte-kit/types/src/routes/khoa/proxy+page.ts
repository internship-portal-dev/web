// @ts-nocheck
import { loadAPI, type BaseResponse } from "$lib";
import type { PageLoad } from "./$types";
import { env } from "$env/dynamic/public";

export type Student = {
  fullName: string;
  studentCode: string;
  class: string;
  phoneNumber: string;
  email: string;
  idCard: string;
  isFirst: boolean;
  faculty: string;
  department: string;
  position: string;
  batch: string;
  hoursTotals: number;
  status: "active" | "paused" | "done";
}

type PageInfo = {
  nextCursor: string | null,
  prevCursor: string | null,
  nextPage: boolean,
  prevPage: boolean,
}

type ResponseDetails = {
  statusActive: number;
  statusPause: number;
  pageInfo: PageInfo,
  students: Student[];
}

type ResponseStats = {
  total: number;
  active: number;
  paused: number
}

type DepartmentAssignment = {
  fullName: string;
  totalInterns: number;
  activeInterns: number;
  pausedInterns: number;
}

type ResponseAssign = {
  departments: DepartmentAssignment[];
}


export const load = async ({ parent, url }: Parameters<PageLoad>[0]) => {
  await parent();

  const next = url.searchParams.get('next');
  const prev = url.searchParams.get('prev');
  const limit = env.PUBLIC_VITE_LIMIT_PAGINATION;

  const detailsParams: any = { limit, type: "khoa" };
  if (next) detailsParams.next = next;
  if (prev) detailsParams.prev = prev;

  const response_details = await loadAPI.get<BaseResponse<ResponseDetails>>("intern/get-details-intern", { params: detailsParams });
  const response_stats = await loadAPI.get<BaseResponse<ResponseStats>>("intern/get-stats", { params: { type: "khoa" } })
  const response_assign = await loadAPI.get<BaseResponse<ResponseAssign>>("intern/assign-department")

  if (response_details.data.success && response_details.data.data
    && response_stats.data.success && response_stats.data.data
    && response_assign.data.success && response_assign.data.data)
    return {
      details: response_details.data.data,
      stats: response_stats.data.data,
      assign: response_assign.data.data
    }

  return {
    details: {
      statusActive: 0,
      statusPause: 0,
      pageInfo: {
        nextCursor: null,
        prevCursor: null,
        nextPage: false,
        prevPage: false
      },
      students: []
    },
    stats: {
      total: 0,
      active: 0,
      paused: 0
    },
    assign: {
      departments: []
    }
  };
}
