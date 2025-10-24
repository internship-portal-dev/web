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

type department = {
    id: number;
    fullName: string;
    studentCount: number;
    activeCount: number;
    pausedCount: number;
}

type newIntern = {
    id: string;
    fullName: string;
    avatar: string;
    batch: string;
    faculty: string;
    department: string;
}

type Faculty = {
    statusActive: number;
    statusPause: number;
    students: Student[];
    departments: department[];
    newInterns: newIntern[]
}

export const load: PageServerLoad = () => {

    const mockData: Faculty = {
  statusActive: 12,
  statusPause: 3,
  students: [
    {
      fullName: "Nguyễn Văn A",
      studentCode: "SV001",
      class: "CNTT2021A",
      phoneNumber: "0901234567",
      email: "vana@example.com",
      idCard: "012345678",
      isFirst: true,
      faculty: "Công nghệ thông tin",
      department: "Phát triển phần mềm",
      position: "Thực tập Frontend",
      batch: "2025-06",
      hoursTotals: 120,
      hoursThisMonth: 40,
      status: "active"
    },
    {
      fullName: "Trần Thị B",
      studentCode: "SV002",
      class: "CNTT2021B",
      phoneNumber: "0912345678",
      email: "thib@example.com",
      idCard: "987654321",
      isFirst: false,
      faculty: "Công nghệ thông tin",
      department: "Mạng máy tính",
      position: "Thực tập Backend",
      batch: "2025-06",
      hoursTotals: 100,
      hoursThisMonth: 20,
      status: "paused"
    },
    {
      fullName: "Phạm Minh C",
      studentCode: "SV003",
      class: "CNTT2021A",
      phoneNumber: "0934567890",
      email: "minhc@example.com",
      idCard: "135792468",
      isFirst: false,
      faculty: "Công nghệ thông tin",
      department: "Trí tuệ nhân tạo",
      position: "Thực tập Data Engineer",
      batch: "2025-06",
      hoursTotals: 150,
      hoursThisMonth: 50,
      status: "done"
    }
  ],
  departments: [
    {
      id: 1,
      fullName: "Phát triển phần mềm",
      studentCount: 5,
      activeCount: 3,
      pausedCount: 2
    },
    {
      id: 2,
      fullName: "Mạng máy tính",
      studentCount: 4,
      activeCount: 2,
      pausedCount: 1
    },
    {
      id: 3,
      fullName: "Trí tuệ nhân tạo",
      studentCount: 3,
      activeCount: 2,
      pausedCount: 0
    }
  ],
  newInterns: [
    {
      id: "NI001",
      fullName: "Lê Thị D",
      avatar: "/avatars/d.jpg",
      batch: "2025-07",
      faculty: "Công nghệ thông tin",
      department: "Khoa học dữ liệu"
    },
    {
      id: "NI002",
      fullName: "Võ Đức E",
      avatar: "/avatars/e.jpg",
      batch: "2025-07",
      faculty: "Công nghệ thông tin",
      department: "An toàn thông tin"
    },
    {
      id: "NI003",
      fullName: "Đinh Văn F",
      avatar: "/avatars/f.jpg",
      batch: "2025-07",
      faculty: "Công nghệ thông tin",
      department: "Phần mềm nhúng"
    }
  ]
};

    return mockData;

}