import { type Handle, redirect, error } from '@sveltejs/kit';
import { createServerFetch } from '$lib/utils/ServerFetch';

const protectedRoutes: Record<string, string[]> = {
  '/admin': ['admin'],
  '/don-vi': ['donvi', 'khoa', 'admin'],
  '/khoa': ['khoa', 'admin'],
  '/sinh-vien': ['sinhvien', 'donvi']
};

export const handle: Handle = async ({ event, resolve }) => {
  const { cookies, url } = event;
  
  const serverFetch = createServerFetch(event);
  event.locals.serverFetch = serverFetch;
  

  event.locals.accessToken = 'fake-token';
  event.locals.userRole = 'sinhvien'; // Change to: 'sinhvien' | 'donvi' | 'khoa' | 'admin'
  return await resolve(event);
  
  const rfCookie = cookies.get('mjdwuw');
  
  const isProtectedRoute = Object.keys(protectedRoutes).some(route => 
    url.pathname.startsWith(route)
  );
  
  if (isProtectedRoute && !rfCookie) throw redirect(303, '/');
  
  if (isProtectedRoute && rfCookie) {
      const response = await serverFetch.post('auth/get-token',{},
        {
          headers: {
            Cookie: `mjdwuw=${rfCookie}`
          }
        }
      );
      
      if (response.success && response.data?.at) {
        const accessToken = response.data.at;
        
        const payloadJson = Buffer.from(accessToken.split('.')[1], 'base64').toString('utf-8');
        const payload = JSON.parse(payloadJson);
        const userRole = payload?.role;
        
        const requiredRoles = Object.entries(protectedRoutes).find(([route]) => 
          url.pathname.startsWith(route)
        )?.[1];
        
        if (requiredRoles && !requiredRoles.includes(userRole)) throw error(403, 'Forbidden');
        
        event.locals.accessToken = accessToken;
        event.locals.userRole = userRole;
      } else {
        cookies.delete('mjdwuw', { path: '/' });
        throw redirect(303, '/');
      }
  }
  
  const response = await resolve(event);
  return response;
};
