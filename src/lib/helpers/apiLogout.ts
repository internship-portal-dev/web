import { goto } from "$app/navigation";
import { clientAPI, AT } from "$lib";

export async function Logout() {  
    const response = await clientAPI.post("auth/logout",{})
    if(response.status){AT.set(null);}
    goto('/')
} 