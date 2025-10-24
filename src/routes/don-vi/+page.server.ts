import type { PageServerLoad } from "./$types";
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
  const mockData: Response = {
  "statusActive": 7,
  "statusPause": 3,
  "pageInfo": {
    "nextCursor": "cursor_2",
    "prevCursor": null,
    "nextPage": true,
    "prevPage": false
  },
  "students": [
    {
      "fullName": "Nguyễn Văn A",
      "studentCode": "SV001",
      "class": "CTK44",
      "phoneNumber": "0901234567",
      "email": "vana@example.com",
      "idCard": "012345678901",
      "isFirst": true,
      "faculty": "Công nghệ thông tin",
      "department": "Khoa học máy tính",
      "position": "Thực tập Frontend",
      "batch": "2025-06",
      "hoursTotals": 160,
      "hoursThisMonth": 80,
      "status": "active"
    },
    {
      "fullName": "Trần Thị B",
      "studentCode": "SV002",
      "class": "DTK42",
      "phoneNumber": "0912345678",
      "email": "thib@example.com",
      "idCard": "023456789012",
      "isFirst": false,
      "faculty": "Điện - Điện tử",
      "department": "Tự động hóa",
      "position": "Thực tập Điện tử",
      "batch": "2025-03",
      "hoursTotals": 120,
      "hoursThisMonth": 60,
      "status": "paused"
    },
    {
      "fullName": "Phạm Minh C",
      "studentCode": "SV003",
      "class": "QTKD45",
      "phoneNumber": "0923456789",
      "email": "minhc@example.com",
      "idCard": "034567890123",
      "isFirst": true,
      "faculty": "Kinh tế",
      "department": "Quản trị kinh doanh",
      "position": "Thực tập Kinh doanh",
      "batch": "2025-09",
      "hoursTotals": 200,
      "hoursThisMonth": 100,
      "status": "active"
    },
    {
      "fullName": "Lê Văn D",
      "studentCode": "SV004",
      "class": "CK46",
      "phoneNumber": "0934567890",
      "email": "vand@example.com",
      "idCard": "045678901234",
      "isFirst": false,
      "faculty": "Cơ khí",
      "department": "Cơ điện tử",
      "position": "Thực tập Cơ khí",
      "batch": "2025-12",
      "hoursTotals": 180,
      "hoursThisMonth": 90,
      "status": "done"
    },
    {
      "fullName": "Nguyễn Thị E",
      "studentCode": "SV005",
      "class": "NN47",
      "phoneNumber": "0945678901",
      "email": "thie@example.com",
      "idCard": "056789012345",
      "isFirst": true,
      "faculty": "Ngoại ngữ",
      "department": "Tiếng Anh",
      "position": "Thực tập Biên phiên dịch",
      "batch": "2026-01",
      "hoursTotals": 140,
      "hoursThisMonth": 70,
      "status": "active"
    },
    {
      "fullName": "Võ Đức F",
      "studentCode": "SV006",
      "class": "XH48",
      "phoneNumber": "0956789012",
      "email": "ducf@example.com",
      "idCard": "067890123456",
      "isFirst": false,
      "faculty": "Khoa học xã hội",
      "department": "Tâm lý học",
      "position": "Thực tập Tư vấn tâm lý",
      "batch": "2025-10",
      "hoursTotals": 130,
      "hoursThisMonth": 60,
      "status": "paused"
    },
    {
      "fullName": "Hoàng Gia G",
      "studentCode": "SV007",
      "class": "CNTT49",
      "phoneNumber": "0967890123",
      "email": "giag@example.com",
      "idCard": "078901234567",
      "isFirst": true,
      "faculty": "Công nghệ thông tin",
      "department": "Kỹ thuật phần mềm",
      "position": "Thực tập Backend",
      "batch": "2025-08",
      "hoursTotals": 190,
      "hoursThisMonth": 95,
      "status": "active"
    }
  ]
}

  return mockData;
}