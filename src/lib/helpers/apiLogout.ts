import { goto } from "$app/navigation";
import { baseCallAPI, AT } from "$lib";
import { invalidateAll } from "$app/navigation";

export async function logout() {  
    const response = await baseCallAPI.post("auth/logout",{})
    if(response.status){invalidateAll}
    goto('/')
} 