import type { PageServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type Department = {
    id: number;
    name: string;
}

type Faculty = {
    id: number;
    name: string;
    department: Department[]
}

export const load: PageServerLoad = async ({ cookies }) => {
 const faculties: Faculty[] = [
	{
		id: 1,
		name: "Khoa Công nghệ Thông tin",
		department: [
			{ id: 1, name: "Khoa học máy tính" },
			{ id: 2, name: "Hệ thống thông tin" },
			{ id: 3, name: "Kỹ thuật phần mềm" },
			{ id: 4, name: "Mạng máy tính và Truyền thông" },
		],
	},
	{
		id: 2,
		name: "Khoa Điện - Điện tử",
		department: [
			{ id: 5, name: "Tự động hóa" },
			{ id: 6, name: "Kỹ thuật điện" },
			{ id: 7, name: "Điện tử viễn thông" },
			{ id: 8, name: "Năng lượng tái tạo" },
		],
	},
	{
		id: 3,
		name: "Khoa Kinh tế",
		department: [
			{ id: 9, name: "Kế toán" },
			{ id: 10, name: "Tài chính - Ngân hàng" },
			{ id: 11, name: "Quản trị kinh doanh" },
			{ id: 12, name: "Kinh tế quốc tế" },
		],
	},
	{
		id: 4,
		name: "Khoa Cơ khí",
		department: [
			{ id: 13, name: "Kỹ thuật cơ khí" },
			{ id: 14, name: "Cơ điện tử" },
			{ id: 15, name: "Chế tạo máy" },
			{ id: 16, name: "Thiết kế sản phẩm công nghiệp" },
		],
	},
	{
		id: 5,
		name: "Khoa Ngoại ngữ",
		department: [
			{ id: 17, name: "Tiếng Anh" },
			{ id: 18, name: "Tiếng Nhật" },
			{ id: 19, name: "Tiếng Trung" },
			{ id: 20, name: "Tiếng Hàn" },
		],
	},
	{
		id: 6,
		name: "Khoa Khoa học Xã hội và Nhân văn",
		department: [
			{ id: 21, name: "Tâm lý học" },
			{ id: 22, name: "Xã hội học" },
			{ id: 23, name: "Ngôn ngữ học" },
			{ id: 24, name: "Triết học" },
		],
	},
];


    return { faculties };
}