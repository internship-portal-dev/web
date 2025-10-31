import type { PageServerLoad } from "./$types";
import type { BaseResponse } from "$lib";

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

export const load: PageServerLoad = async ({ locals }) => {
	
	const response = await locals.serverFetch.get<Response>("applicationform/get-data-form");
	
	if (response.success && response.data) {
		return {
			faculties: response.data.faculties,
			departments: response.data.departments,
			positions: response.data.positions
		};
	}
	
	return {
		error: response.message,
		faculties: [],
		departments: [],
		positions: []
	};
}