import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

type Student = {
    id: string;
    fullName: string;
    avatar: string;
    batch: string;
    hoursTotals: number;
    faculty: string;
    department: string;
    status: string;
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
        students: [
            {
                id: 'SV001',
                fullName: 'Nguyễn Văn A',
                avatar: "https://i.pravatar.cc/150?img=2",
                batch: 'K2022',
                hoursTotals: 120,
                hoursThisMonth: 20,
                faculty: 'Công nghệ thông tin',
                department: "Phòng Thí Nghiệm AI",
                status: 'active'
            },
            {
                id: 'SV002',
                fullName: 'Trần Thị B',
                avatar: "https://i.pravatar.cc/150?img=1",
                batch: 'K2021',
                hoursTotals: 200,
                hoursThisMonth: 35,
                faculty: 'Điện tử - cơ điện',
                department: "Phòng IoT",

                status: 'paused'
            }
        ],
        departments: [
            {
                id: 1,
                fullName: 'Phòng Thí Nghiệm AI',
                studentCount: 10,
                activeCount: 8,
                pausedCount: 2
            },
            {
                id: 2,
                fullName: 'Phòng IoT',
                studentCount: 7,
                activeCount: 6,
                pausedCount: 1
            }
        ],
        statusActive: 8,
        statusPause: 10
    };

    return mockData;

}