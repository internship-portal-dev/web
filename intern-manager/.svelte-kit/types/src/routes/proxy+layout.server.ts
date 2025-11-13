// @ts-nocheck
import type { LayoutServerLoad } from "./$types";

export const load = async ({ locals }: Parameters<LayoutServerLoad>[0]) => {
    if (locals.accessToken && locals.userRole) {
        return { 
            login: true, 
            at: locals.accessToken, 
            role: locals.userRole 
        };
    }
    return { login: false };
};