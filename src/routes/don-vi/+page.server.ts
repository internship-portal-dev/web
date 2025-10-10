import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

type Student = {
  id: string;
  fullName: string;
  avatar: string;
  batch: string;
  hoursTotals: number;
  hoursThisMonth: number;
  faculty: string;
  status: string;
}

type PageInfo = {
  nextCursor: string | null,
  prevCursor: string | null,
  nextPage: boolean,
  prevPage: boolean,
}

type Students = {
  statusActive: number;
  statusPause: number;
  pageInfo: PageInfo,
  students: Student[];
}

// export const load: PageServerLoad = async ({cookies}) => {
//     const rfCookie = cookies.get("mjdwuw");
//     if (!rfCookie) {
//         return { success: false }
//     }
//     const response = await baseCallAPI.post<BaseResponse<Student[]>>("/a/a",{},
//         { headers: { Cookie: `mjdwuw=${rfCookie}` } });
//     if(response.data.success){
//         return { students: response.data.data || [] };
//     }
//     return { students: [] };
// }

export const load: PageServerLoad = () => {
  const Students: Students = {
    students: [
      {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
      {
        id: "SV003",
        fullName: "Lê Văn C",
        avatar: "https://i.pravatar.cc/150?img=3",
        batch: "2025-07",
        hoursTotals: 80,
        hoursThisMonth: 20,
        faculty: "Hệ thống thông tin",
        status: "paused"
      }, {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
       {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
       {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
       {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
       {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
       {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      },
       {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      }, {
        id: "SV001",
        fullName: "Nguyễn Văn A",
        avatar: "https://i.pravatar.cc/150?img=1",
        batch: "2025-06",
        hoursTotals: 120,
        hoursThisMonth: 40,
        faculty: "Công nghệ thông tin",
        status: "active"
      },
      {
        id: "SV002",
        fullName: "Trần Thị B",
        avatar: "https://i.pravatar.cc/150?img=2",
        batch: "2025-06",
        hoursTotals: 100,
        hoursThisMonth: 35,
        faculty: "K     ỹ thuật phần mềm",
        status: "active"
      }
    ],
    statusActive: 10,
    statusPause: 11
  };


  return Students;
}