import { baseCallAPI, apiSuccessFalse, apiSuccessTrue } from "$lib";
import type { BaseResponse } from "$lib";

export type NewIntern = {
    fullName: string
    studentCode: string
    faculty: string
    department: string
    position: string
}

export type InternDetail = {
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

type Timekeeping = {
    studentCode: string;
    date: string;
    hours: number;
}

type PageInfo = {
    nextCursor: string | null,
    prevCursor: string | null,
    nextPage: boolean,
    prevPage: boolean,
}





type TimekeepingRequest = {
    timekeepings: Timekeeping[];
}

type FilterInternsRequest = {
    keyword?: string;
    type: string;
    status?: string;
    position?: string;
    pageinfo: PageInfo
}





type FilterInternsResponse = {
    students: InternDetail[];
    pageinfo: PageInfo
}

type GetApplicationForm = {
    applicationForm: NewIntern[]
}




export async function approveIntern(studentCode: string): Promise<BaseResponse> {
    const response = await baseCallAPI.post("intern/approve", { studentCode });
    return response.data;
}

export async function completeEarly(studentCode: string): Promise<BaseResponse> {
    const response = await baseCallAPI.patch('intern/complete-early', { studentCode });
    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

export async function GetApplicationForm(): Promise<BaseResponse<GetApplicationForm>> {
    const response = await baseCallAPI.get("applicationform/application-form",{ params: { type: "donvi" } });

    if (response.data.success) return response.data;
    return {
        success: false,
        message: response.data.message,
        data: { applicationForm: [] }
    };

}

export const SubmitTimekeeping = async (data: TimekeepingRequest): Promise<BaseResponse> => {
    const response = await baseCallAPI.post<BaseResponse>("intern/timekeeping", data);

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

export const FilterInterns = async (data: FilterInternsRequest, signal?: AbortSignal): Promise<BaseResponse<FilterInternsResponse>> => {
    const response = await baseCallAPI.get<BaseResponse<FilterInternsResponse>>("intern/filter-intern", { params: data, signal });

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

export const ExportInterns = async (): Promise<Blob> => {
    const response = await baseCallAPI.get("intern/export", {
        params: { type: "donvi" },
        responseType: 'blob'
    });

    return response.data;
}

export const AddSupervisor = async (studentcode: string[]): Promise<BaseResponse> => {
    const response = await baseCallAPI.post("account/add-supervisor", { StudentCode: studentcode })

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

export const ApproveDepartment = async (studentCodes: string[]): Promise<BaseResponse> => {
    const response = await baseCallAPI.post("applicationform/approve-department", { StudentCodes: studentCodes });

    if (!response.data.success) apiSuccessFalse.set(response.data.message);
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

