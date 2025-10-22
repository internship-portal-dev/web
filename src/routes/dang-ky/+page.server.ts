import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";

 type Department = {
	id: number;
	name: string;
	facultyId: number;
}

type Faculty = {
	id: number;
	name: string;
}

 type Position = {
	id: number;
	name: string;
	departmentId: number;
}

export const load: PageServerLoad = async ({ cookies }) => {
 const faculties: Faculty[] = [
	{ id: 1, name: "Khoa Công nghệ Thông tin" },
	{ id: 2, name: "Khoa Điện - Điện tử" },
	{ id: 3, name: "Khoa Kinh tế" },
	{ id: 4, name: "Khoa Cơ khí" },
	{ id: 5, name: "Khoa Ngoại ngữ" },
	{ id: 6, name: "Khoa Khoa học Xã hội và Nhân văn" },
];

 const departments: Department[] = [
	{ id: 1, name: "Khoa học máy tính", facultyId: 1 },
	{ id: 2, name: "Hệ thống thông tin", facultyId: 1 },
	{ id: 3, name: "Kỹ thuật phần mềm", facultyId: 1 },
	{ id: 4, name: "Mạng máy tính và Truyền thông", facultyId: 1 },

	{ id: 5, name: "Tự động hóa", facultyId: 2 },
	{ id: 6, name: "Kỹ thuật điện", facultyId: 2 },
	{ id: 7, name: "Điện tử viễn thông", facultyId: 2 },
	{ id: 8, name: "Năng lượng tái tạo", facultyId: 2 },

	{ id: 9, name: "Kế toán", facultyId: 3 },
	{ id: 10, name: "Tài chính - Ngân hàng", facultyId: 3 },
	{ id: 11, name: "Quản trị kinh doanh", facultyId: 3 },
	{ id: 12, name: "Kinh tế quốc tế", facultyId: 3 },

	{ id: 13, name: "Kỹ thuật cơ khí", facultyId: 4 },
	{ id: 14, name: "Cơ điện tử", facultyId: 4 },
	{ id: 15, name: "Chế tạo máy", facultyId: 4 },
	{ id: 16, name: "Thiết kế sản phẩm công nghiệp", facultyId: 4 },

	{ id: 17, name: "Tiếng Anh", facultyId: 5 },
	{ id: 18, name: "Tiếng Nhật", facultyId: 5 },
	{ id: 19, name: "Tiếng Trung", facultyId: 5 },
	{ id: 20, name: "Tiếng Hàn", facultyId: 5 },

	{ id: 21, name: "Tâm lý học", facultyId: 6 },
	{ id: 22, name: "Xã hội học", facultyId: 6 },
	{ id: 23, name: "Ngôn ngữ học", facultyId: 6 },
	{ id: 24, name: "Triết học", facultyId: 6 },
];

 const positions: Position[] = [
	// CNTT
	{ id: 1, name: "Thực tập viên Frontend", departmentId: 1 },
	{ id: 2, name: "Thực tập viên Backend", departmentId: 1 },
	{ id: 3, name: "Thực tập viên DevOps", departmentId: 4 },

	// Điện
	{ id: 4, name: "Thực tập viên Tự động hóa", departmentId: 5 },
	{ id: 5, name: "Thực tập viên Điện", departmentId: 6 },

	// Kinh tế
	{ id: 6, name: "Thực tập viên Kế toán", departmentId: 9 },
	{ id: 7, name: "Thực tập viên Tài chính", departmentId: 10 },

	// Cơ khí
	{ id: 8, name: "Thực tập viên Cơ khí", departmentId: 13 },

	// Ngoại ngữ
	{ id: 9, name: "Thực tập viên Biên phiên dịch", departmentId: 17 },

	// Xã hội
	{ id: 10, name: "Thực tập viên Nghiên cứu", departmentId: 21 },
];

	return { faculties, departments, positions };
	}