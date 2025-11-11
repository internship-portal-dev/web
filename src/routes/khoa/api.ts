import { baseCallAPI,type BaseResponse ,apiSuccessFalse, apiSuccessTrue } from "$lib";

export type NewIntern = {
    fullName: string
    studentCode: string
    faculty: string
    department: string
    position: string
}

type PageInfo = {
    nextCursor: string | null,
    prevCursor: string | null,
    nextPage: boolean,
    prevPage: boolean,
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
















type FilterInternsRequest = {
    keyword?: string;
    type: string;
    status?: string;
    department?: string;
    pageinfo: PageInfo
}








type FilterInternsResponse = {
    students: InternDetail[];
    pageinfo: PageInfo
}

type GetApplicationForm = {
    applicationForm: NewIntern[]
}

export async function getApplicationForm(): Promise<BaseResponse<GetApplicationForm>> {
    const response = await baseCallAPI.get("applicationform/application-form",{ params: { type: "khoa" } });

    if (response.data.success) return response.data;
    return {
        success: false,
        message: response.data.message,
        data: { applicationForm: [] }
    };
}

export const filterInterns = async (data: FilterInternsRequest, signal?: AbortSignal): Promise<BaseResponse<FilterInternsResponse>> => {
    const response = await baseCallAPI.get<BaseResponse<FilterInternsResponse>>("intern/filter-intern", { params: data, signal });

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

export const exportReport = async (): Promise<Blob> => {
    const response = await baseCallAPI.get("intern/export", {
        params: { type: "khoa" },
        responseType: 'blob'
    });

    return response.data;
}

export const approveFaculty = async(studentCodes: string[]): Promise<BaseResponse> => {
    const response = await baseCallAPI.post<BaseResponse>("applicationform/approve-faculty", { StudentCodes: studentCodes });

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}