import { goto } from "$app/navigation";
import { baseCallAPI, AT } from "$lib";

export async function APILogout() {  
    const response = await baseCallAPI.post("/Logout/Logout",{})
    if(response.status){AT.set(null);}
    goto('/')
} 