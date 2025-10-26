import { goto } from "$app/navigation";
import { baseCallAPI, AT } from "$lib";

export async function Logout() {  
    const response = await baseCallAPI.post("auth/logout",{})
    if(response.status){AT.set(null);}
    goto('/')
} 