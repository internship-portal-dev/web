import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

type Teacher = {
  fullName: string;
  avatar: string;
  faculty: string;
  phoneNumber: string;
};

type Daily = {
  day: Date;
  hours: number
}

type Monthly = {
  monthYear: Date;
  hours: number
}

type Report = {
  title: string;
  note: string
}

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
  timesheet: Daily[];
  monthlySummary: Monthly[];
  report: Report[];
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

export const load: PageServerLoad = async ({ cookies }) => {
  const mockStudent:
    Student = {
    fullName: "Nguyễn Văn A",
    hoursTotals: 120,
    hoursThisMonth: 40,
    daysTotals: 10,
    faculty: "Công nghệ thông tin",
    department: "Câu lạc bộ lập trình (B301)",
    batch: "2026-06",
    project: "Hệ thống quản lý sinh viên",
    status: "đang thực tập",
    sizeTeam: 4,
    timesheet: [
      { day: new Date("2025-09-20"), hours: 4 },
      { day: new Date("2025-09-21"), hours: 6 },
      { day: new Date("2025-09-22"), hours: 5 },
      { day: new Date("2025-09-23"), hours: 3 },
    ],
    monthlySummary: [
      { month: new Date("2025-06-01"), hours: 90 },
      { month: new Date("2025-07-01"), hours: 25 },
      { month: new Date("2025-08-01"), hours: 25 },
      { month: new Date("2025-09-01"), hours: 40 }
    ],
    report: [
      {
        title: "Báo cáo tuần 1",
        note: "Hoàn thành cài đặt môi trường và tìm hiểu yêu cầu dự án."
      },
      {
        title: "Báo cáo tuần 2",
        note: "Thiết kế cơ sở dữ liệu, xây dựng API cho chức năng đăng nhập."
      },
      {
        title: "Báo cáo tuần 3",
        note: "Hoàn thành giao diện quản lý sinh viên, kết nối API."
      },
      {
        title: "Báo cáo tuần 4",
        note: "Viết tài liệu hướng dẫn sử dụng hệ thống."
      }
    ],
    advisor: {
      fullName: "TS. Trần Văn B",
      avatar: "https://i.pravatar.cc/160?img=15",
      faculty: "Khoa CNTT",
      phoneNumber: "0123456789",
    },
  };

  return mockStudent;
}