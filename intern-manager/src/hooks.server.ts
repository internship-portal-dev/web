import { type Handle, redirect, error } from '@sveltejs/kit';
import { createServerFetch } from './lib/utils/ServerFetch';
import type { BaseResponse } from '$lib';

type TokenResponse = {
  at: string;
};

const protectedRoutes: Record<string, string[]> = {
  '/admin': ['admin'],
  '/don-vi': ['donvi', 'khoa', 'admin'],
  '/khoa': ['khoa', 'admin'],
  '/sinh-vien': ['sinhvien', 'donvi']
};

const roleRoutes: Record<string, string> = {
  'sinhvien': '/sinh-vien',
  'donvi': '/don-vi',
  'khoa': '/khoa',
  'admin': '/admin'
};

export const handle: Handle = async ({ event, resolve }) => {
  const { cookies, url } = event;

  const serverFetch = createServerFetch(event);
  event.locals.serverFetch = serverFetch;

  const rfCookie = cookies.get('mjdwuw');

  if (!rfCookie && url.pathname !== '/' && url.pathname !== "/dang-ky") throw redirect(303, '/');

  if (rfCookie) {
    const response = await serverFetch.post<TokenResponse>('auth/get-token', {},
      {
        headers: {
          Cookie: `mjdwuw=${rfCookie}`
        }
      }
    );
    if (response.success && response.data?.at) {

      const rawSetCookie = response.headers.get('set-cookie');
      if (rawSetCookie) {
        const cookieArray = rawSetCookie.split(',');
        const age = 7 * 24 * 60 * 60;

        cookieArray.forEach((cookieStr: string) => {
          const [cookiePart] = cookieStr.split(';');
          const [name, value] = cookiePart.split('=');

          if (name && value) {
            cookies.set(name.trim(), value.trim(), {
              httpOnly: true,
              maxAge: age,
              secure: true,
              sameSite: 'lax',
              path: '/'
            });
          }
        });
      }

      const accessToken = response.data.at;
      const payloadJson = Buffer.from(accessToken.split('.')[1], 'base64').toString('utf-8');
      const payload = JSON.parse(payloadJson);
      const userRole = payload?.role;

      event.locals.accessToken = accessToken;
      event.locals.userRole = userRole;

      if (url.pathname === '/' && userRole && roleRoutes[userRole]) throw redirect(302, roleRoutes[userRole]);

      const routeEntry = Object.entries(protectedRoutes).find(([route]) =>
        url.pathname.startsWith(route)
      );

      if (routeEntry) {
        const requiredRoles = routeEntry[1];
        if (userRole && !requiredRoles.includes(userRole)) throw error(403, 'Không có quyền truy cập');
      }
    } else {
      // cookies.delete('mjdwuw', { path: '/' });
      throw redirect(303, '/');
    }
  }

  const response = await resolve(event);
  return response;
};
