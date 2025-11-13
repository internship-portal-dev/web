import { r as redirect } from './index-Bc6mrUAx.js';
import './index2-DuiqWd8C.js';
import './shared-server-Ff-6P71p.js';

const protectedRoutes = {
  "/admin": ["admin"],
  "/don-vi": ["donvi", "khoa", "admin"],
  "/khoa": ["khoa", "admin"],
  "/sinh-vien": ["sinhvien", "donvi"]
};
const handle = async ({ event, resolve }) => {
  const { cookies, url } = event;
  event.locals.accessToken = void 0;
  event.locals.userRole = void 0;
  const accessTokenCookie = cookies.get("accessToken");
  const refreshCookie = cookies.get("mjdwuw");
  if (accessTokenCookie) {
    try {
      const payloadJson = Buffer.from(accessTokenCookie.split(".")[1], "base64").toString("utf-8");
      const payload = JSON.parse(payloadJson);
      event.locals.accessToken = accessTokenCookie;
      event.locals.userRole = payload?.role;
    } catch (e) {
      event.locals.accessToken = accessTokenCookie;
    }
  } else if (refreshCookie) {
    event.locals.accessToken = void 0;
    event.locals.userRole = void 0;
  }
  const isProtectedRoute = Object.keys(protectedRoutes).some((route) => url.pathname.startsWith(route));
  if (isProtectedRoute) {
    if (!accessTokenCookie && !refreshCookie) {
      throw redirect(303, "/");
    }
    const userRole = event.locals.userRole;
    if (userRole) {
      for (const [route, requiredRoles] of Object.entries(protectedRoutes)) {
        if (url.pathname.startsWith(route) && !requiredRoles.includes(userRole)) {
          throw redirect(303, "/");
        }
      }
    }
  }
  return resolve(event);
};

export { handle };
//# sourceMappingURL=hooks.server-D-hx7zAP.js.map
