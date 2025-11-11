import { apiSuccessFalse, apiSuccessTrue, baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

export type ApplicationFormRequest = {
    studentCode: string;
    fullName: string;
    class: string;
    email: string;
    phoneNumber: string;
    idCard: string;
    idFaculty: number;
    idDepartment: number;
    idPosition: number;
    isFirst: boolean;
}

export const submitForm = async (data: ApplicationFormRequest): Promise<BaseResponse> => {
    const response = await baseCallAPI.post<BaseResponse>("applicationform/submit", data);
    
    if(!response.data.success)  apiSuccessFalse.set(response.data.message)
    else apiSuccessTrue.set(response.data.message);
        
    return response.data;
}
