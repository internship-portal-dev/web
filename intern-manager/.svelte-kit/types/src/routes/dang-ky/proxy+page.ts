// @ts-nocheck
import type { PageLoad } from "./$types";
import { loadAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type Department = {
	id: number;
	name: string;
	idFaculty: number | null;
}

export type Faculty = {
	id: number;
	name: string;
}

export type Position = {
	id: number;
	name: string;
	idDepartment: number;
}

export type Response = {
	faculties: Faculty[];
	departments: Department[];
	positions: Position[];
}

export const load = async () => {
	const response = await loadAPI.get<BaseResponse<Response>>("organization/get-structure");
	if (response.data.success && response.data.data) {
		return {
			faculties: response.data.data.faculties,
			departments: response.data.data.departments,
			positions: response.data.data.positions
		};
	}
};
;null as any as PageLoad;