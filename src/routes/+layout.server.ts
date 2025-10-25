import type { LayoutServerLoad } from "./$types";
import { baseCallAPI } from "$lib";
import type { BaseResponse } from "$lib";

interface GetTokenData { at: string }
type GetTokenResponse = BaseResponse<GetTokenData>

export const load: LayoutServerLoad = async ({ cookies }) => {
    const rfCookie = cookies.get("mjdwuw");
    
    if (!rfCookie) return { login: false }
    else {
        try {
            const response = await baseCallAPI.post<GetTokenResponse>(
                "auth/get-token", {},
                { headers: { Cookie: `mjdwuw=${rfCookie}` } });
            
            if (response.data.success && response.data.data) {
                const cookieHeader = response.headers['set-cookie'];
                if (cookieHeader) {
                    const cookieArray = Array.isArray(cookieHeader) ? cookieHeader : [cookieHeader];
                    const age = 7 * 24 * 60 * 60 * 1000;
                    cookieArray.forEach(o => {
                        const [cookiePart] = o.split(';');
                        const [name, value] = cookiePart.split('=');
                        cookies.set(name.trim(), value.trim(), {
                            httpOnly: true,
                            maxAge: age,
                            secure: true,
                            sameSite: "lax",
                            path: "/"
                        });
                    })
                };
                const payloadJson = Buffer.from(response.data.data.at.split('.')[1], 'base64').toString('utf-8')
                const payload = JSON.parse(payloadJson)
                const role = payload?.role        
                return { login: true, at: response.data.data.at, role: role };
            } else { 
                // cookies.delete('mjdwuw', { path: '/' });
                return { login: false };
            }
        } catch (error) {
            return { login: false };
        }
    }
}