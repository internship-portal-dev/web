import { apiSuccessFalse, apiSuccessTrue, baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type AddDepartmentRequest = {
	name: string;
	idFaculty: number | null;
}

export type AddLecturerRequest = {
	fullName: string;
	lecturerCode: string;
	phoneNumber: string;
	idDepartment: number;
}

export type EditDepartmentRequest = {
	oldName: string;
	newName: string;
	oldIdFaculty: number | null;
	newIdFaculty: number | null;
}

export const addDepartment = async (data: AddDepartmentRequest) => {
    const response = await baseCallAPI.post<BaseResponse<null>>("organization/add-department", data);
    if (response.data.success) apiSuccessTrue.set(response.data.message);
    else apiSuccessFalse.set(response.data.message);
    return response.data;
}

export const addFaculty = async (name:string) => {
    const response = await baseCallAPI.post<BaseResponse<null>>("organization/add-faculty", { name });
    if (response.data.success) apiSuccessTrue.set(response.data.message);
    else apiSuccessFalse.set(response.data.message);
    return response.data;
}

export const addLecturer = async (data: AddLecturerRequest) => {
    const response = await baseCallAPI.post<BaseResponse<null>>("account/add-lecturer", data);
    if (response.data.success)  apiSuccessTrue.set(response.data.message);
    else apiSuccessFalse.set(response.data.message);
    return response.data;
}

export const editDepartment = async (data: EditDepartmentRequest) => {
    const response = await baseCallAPI.post<BaseResponse<null>>("organization/change-department", data);
    if (response.data.success) apiSuccessTrue.set(response.data.message);
    else apiSuccessFalse.set(response.data.message);
    return response.data;
}   