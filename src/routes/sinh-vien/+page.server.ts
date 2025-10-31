import type { PageServerLoad } from "./$types";
import type { BaseResponse } from "$lib";


type Lecturer = {
  fullName: string;
  faculty: string;
  phoneNumber: string;
};

type Daily = {
  day: Date;
  hours: number
}

type Monthly = {
  month: string;
  hours: number
}

type Report = {
  title: string;
  note: string
}

type Intern = {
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
  timeSheet: Daily[];
  monthlySummary: Monthly[];
  report: Report[];
  advisor: Lecturer;
}


export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.accessToken) return { success: false };
    
    const response = await locals.serverFetch.get<Intern>(
        "/intern/get-profile",
        { token: locals.accessToken }
    );
    
    if (response.success && response.data) {
        return response.data;
    }

    return { 
        error: response.message || 'Error loading profile',
        fullName: "",
        hoursTotals: 0,
        hoursThisMonth: 0,
        daysTotals: 0,
        faculty: "",
        department: "",
        batch: "",
        project: "",
        status: "",
        sizeTeam: 0,
        timeSheet: [],
        monthlySummary: [],
        report: [],
        advisor: {
            fullName: "",
            faculty: "",
            phoneNumber: ""
        }
    };
}

// export const load: PageServerLoad = () => {
//     const mockIntern: Intern = {
//     fullName: "Nguyễn Văn A",
//     hoursTotals: 120,
//     hoursThisMonth: 40,
//     daysTotals: 10,
//     faculty: "Công nghệ thông tin",
//     department: "Câu lạc bộ lập trình (B301)",
//     batch: "2026-06",
//     project: "Hệ thống quản lý sinh viên",
//     status: "đang thực tập",
//     sizeTeam: 4,
//     timesheet: [
//       { day: new Date("2025-09-20"), hours: 4 },
//       { day: new Date("2025-09-21"), hours: 6 },
//       { day: new Date("2025-09-22"), hours: 5 },
//       { day: new Date("2025-09-23"), hours: 3 },
//     ],
//     monthlySummary: [
//       { month: new Date("2025-06-01"), hours: 90 },
//       { month: new Date("2025-07-01"), hours: 25 },
//       { month: new Date("2025-08-01"), hours: 25 },
//       { month: new Date("2025-09-01"), hours: 40 }
//     ],
//     report: [
//       {
//         title: "Báo cáo tuần 1",
//         note: "Hoàn thành cài đặt môi trường và tìm hiểu yêu cầu dự án."
//       },
//       {
//         title: "Báo cáo tuần 2",
//         note: "Thiết kế cơ sở dữ liệu, xây dựng API cho chức năng đăng nhập."
//       },
//       {
//         title: "Báo cáo tuần 3",
//         note: "Hoàn thành giao diện quản lý sinh viên, kết nối API."
//       },
//       {
//         title: "Báo cáo tuần 4",
//         note: "Viết tài liệu hướng dẫn sử dụng hệ thống."
//       }
//     ],
//     advisor: {
//       fullName: "TS. Trần Văn B",
//       faculty: "Khoa CNTT",
//       phoneNumber: "0123456789",
//     },
//   };

//   return mockIntern;
// }