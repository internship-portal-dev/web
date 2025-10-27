import type { PageServerLoad } from "./$types";
import { baseCallAPI, type BaseResponse } from "$lib";
import { error } from "console";

type Department = {
	id: number;
	name: string;
	idFaculty: number;
}

type Faculty = {
	id: number;
	name: string;
}

type Position = {
	id: number;
	name: string;
	idDepartment: number;
}

type Response = {
	faculties: Faculty[];
	departments: Department[];
	positions: Position[];
}

export const load: PageServerLoad = async ({ cookies }) => {
	const response = await baseCallAPI.get<BaseResponse<Response>>("applicationform/get-data-form");
	if (response.data.success && response.data.data) {
		return {
			faculties: response.data.data.faculties,
			departments: response.data.data.departments,
			positions: response.data.data.positions
		};
	}
	return {
		error: response.data.message,
		faculties: [],
		departments: [],
		positions: []
	};
}