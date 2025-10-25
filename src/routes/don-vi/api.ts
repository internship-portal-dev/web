import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type NewIntern = {
    fullName: string
    studentCode: string
    faculty: string
    department: string
    position: string
}

export async function approveIntern(studentCode: string): Promise<BaseResponse> {
    const response = await baseCallAPI.post("/intern/approve", { studentCode });
    return response.data;
}


export async function APITiepNhan() : Promise<NewIntern[]> {
    //     const response = await baseCallAPI.post("/intern/get-new-ntern",{})
    //    if(response.data.success) return 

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


