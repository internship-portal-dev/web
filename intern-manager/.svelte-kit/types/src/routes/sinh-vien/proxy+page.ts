// @ts-nocheck
import type { PageLoad } from "./$types";
import {type BaseResponse, loadAPI, AT } from "$lib";

type Lecturer = {
  fullName: string;
  faculty: string;
  phoneNumber: string;
};

type Daily = {
  day: Date;
  hours: number
}

type Monthly = {
  month: string;
  hours: number
}

type Report = {
  title: string;
  note: string
}

type Intern = {
  fullName: string;
  hoursTotals: number;
  hoursThisMonth: number;
  daysTotals: number;
  faculty: string;
  department: string;
  batch: string;
  project: string,
  status: string;
  sizeTeam: number;
  timeSheet: Daily[];
  monthlySummary: Monthly[];
  report: Report[];
  advisor: Lecturer;
}


export const load = async ({parent}: Parameters<PageLoad>[0]) => {    
  await parent()
    const response = await loadAPI.get<BaseResponse<Intern>>(
        "intern/get-profile",
    );
        
    if (response.data.success && response.data.data) {
        return response.data.data;
    }

    return { 
        error: response.data.message,
        fullName: "",
        hoursTotals: 0,
        hoursThisMonth: 0,
        daysTotals: 0,
        faculty: "",
        department: "",
        batch: "",
        project: "",
        status: "",
        sizeTeam: 0,
        timeSheet: [],
        monthlySummary: [],
        report: [],
        advisor: {
            fullName: "",
            faculty: "",
            phoneNumber: ""
        }
    };
}