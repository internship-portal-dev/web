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

export async function APITiepNhan(): Promise<NewIntern[]> {

    const mockData: NewIntern[] = [
        {
            "fullName": "Nguyễn Văn A",
            "studentCode": "SV001",
            "faculty": "Công nghệ thông tin",
            "department": "Phát triển phần mềm",
            "position": "Thực tập Frontend"
        },
        {
            "fullName": "Trần Thị B",
            "studentCode": "SV002",
            "faculty": "Kinh tế",
            "department": "Marketing",
            "position": "Thực tập Marketing Online"
        },
        {
            "fullName": "Phạm Minh C",
            "studentCode": "SV003",
            "faculty": "Cơ khí",
            "department": "Cơ điện tử",
            "position": "Thực tập Thiết kế CAD"
        },
        {
            "fullName": "Lê Thị D",
            "studentCode": "SV004",
            "faculty": "Ngoại ngữ",
            "department": "Tiếng Anh thương mại",
            "position": "Thực tập Biên phiên dịch"
        },
        {
            "fullName": "Võ Đức E",
            "studentCode": "SV005",
            "faculty": "Điện - Điện tử",
            "department": "Tự động hóa",
            "position": "Thực tập Kỹ thuật viên"
        }
    ]
    return Promise.resolve(mockData)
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

export const AddSupervisor = async (studentcode: string[]) : Promise<BaseResponse> => {
    const response = await baseCallAPI.post("account/add-supervisor", { StudentCode: studentcode })

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}