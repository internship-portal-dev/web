import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

type Teacher = {
  fullName: string;
  avatar: string;
  faculty: string;
  phoneNumber: string;
};

type Student = {
    fullName: string;
    hoursTotals: number;
    hoursThisMonth: number;
    daysTotals: number;
    faculty: string;
    department: string;
    batch: string;
    project: string,
    status: string;
    sizeTeam: number;
    advisor: Teacher; 
  }
  
// export const load: PageServerLoad = async ({cookies}) => {
//     const rfCookie = cookies.get("mjdwuw");
//     if (!rfCookie) {
//         return { success: false }
//     }
//     const response = await baseCallAPI.post<BaseResponse<Student>>("/a/a",{},
//         { headers: { Cookie: `mjdwuw=${rfCookie}` } });
//     if(response.data.success){
//         return response.data.data
//     }
//     return { success: false }
// }

export const load: PageServerLoad = async ({cookies}) => {
    const mockStudent: Student = {
        fullName: "Nguyễn Văn A",
        hoursTotals: 120,
        hoursThisMonth: 40,
        daysTotals: 10,
        faculty: "Công nghệ thông tin",
        department: "Câu lạc bộ lập trình (B301)",
        batch: "2026-06",
        project: "test",
        status: "đang thực tập  ",
        sizeTeam: 4,
        advisor: {
         "fullName": "TS. Trần Văn B",
      "avatar": "https://i.pravatar.cc/160?img=15",
      "faculty": "Khoa CNTT",
      "phoneNumber": "0123456789"
    }
    };
    
    return mockStudent;}