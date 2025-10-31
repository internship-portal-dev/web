import { apiSuccessFalse, apiSuccessTrue, clientAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type AddSeminarRequest = {
    title: string,
    note: string,
    date: string,
    studentCodeGroup: string[]
}

export const AddSeminar = async (data: AddSeminarRequest): Promise<BaseResponse> => {
    const response = await clientAPI.post<BaseResponse>("seminar/add-seminar", data);

    if (!response.data.success) apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
    return response.data;
}