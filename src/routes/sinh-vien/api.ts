import { apiSuccessFalse, apiSuccessTrue, baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type AddSeminarRequest = {
    title: string,
    note: string,
    date: string,
    studentCodeGroup: string[]
}

export type changeInfo = {
    oldPass: string,
    newPass: string,
}

export const addSeminar = async (data: AddSeminarRequest): Promise<BaseResponse> => {
    const response = await baseCallAPI.post<BaseResponse>("seminar/add-seminar", data);

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}

export const changeInfo = async (data: changeInfo) => {
    const response = await baseCallAPI.post<BaseResponse>("account/change-info", data);
    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}