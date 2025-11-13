import { error, redirect } from "@sveltejs/kit";
import { p as public_env } from "./shared-server.js";
class ServerFetch {
  baseURL;
  event;
  constructor(event) {
    this.event = event;
    this.baseURL = public_env.PUBLIC_VITE_BASE_URL_API ?? "";
  }
  buildUrl(path) {
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${this.baseURL}${path}`;
  }
  buildRequestOptions(options = {}) {
    const headers = new Headers(options.headers ?? {});
    if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
    if (options.token) headers.set("Authorization", `Bearer ${options.token}`);
    return {
      ...options,
      headers,
      credentials: options.credentials ?? "include"
    };
  }
  async handleResponse(response) {
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) {
      const status = response.status;
      const message = data?.message ?? "Unexpected server error";
      if (status === 401) throw error(401, message);
      if (status === 403) throw error(403, message);
      if (status === 404) throw error(404, message);
      if (status >= 500) throw error(500, message);
      throw error(status, message);
    }
    return { ...data, headers: response.headers };
  }
  async request(url, options = {}) {
    const fullUrl = this.buildUrl(url);
    const requestOptions = this.buildRequestOptions(options);
    const response = await this.event.fetch(fullUrl, requestOptions);
    return this.handleResponse(response);
  }
  get(url, options) {
    return this.request(url, { ...options, method: "GET" });
  }
  post(url, body, options) {
    return this.request(url, {
      ...options,
      method: "POST",
      body: body !== void 0 ? JSON.stringify(body) : void 0
    });
  }
  put(url, body, options) {
    return this.request(url, {
      ...options,
      method: "PUT",
      body: body !== void 0 ? JSON.stringify(body) : void 0
    });
  }
  delete(url, options) {
    return this.request(url, { ...options, method: "DELETE" });
  }
}
function createServerFetch(event) {
  return new ServerFetch(event);
}
const protectedRoutes = {
  "/admin": ["admin"],
  "/don-vi": ["donvi", "khoa", "admin"],
  "/khoa": ["khoa", "admin"],
  "/sinh-vien": ["sinhvien", "donvi"]
};
const roleRoutes = {
  "sinhvien": "/sinh-vien",
  "donvi": "/don-vi",
  "khoa": "/khoa",
  "admin": "/admin"
};
const handle = async ({ event, resolve }) => {
  const { cookies, url } = event;
  const serverFetch = createServerFetch(event);
  event.locals.serverFetch = serverFetch;
  const rfCookie = cookies.get("mjdwuw");
  if (!rfCookie && url.pathname !== "/") throw redirect(303, "/");
  if (rfCookie) {
    const response2 = await serverFetch.post(
      "auth/get-token",
      {},
      {
        headers: {
          Cookie: `mjdwuw=${rfCookie}`
        }
      }
    );
    if (response2.success && response2.data?.at) {
      const rawSetCookie = response2.headers.get("set-cookie");
      if (rawSetCookie) {
        const cookieArray = rawSetCookie.split(",");
        const age = 7 * 24 * 60 * 60;
        cookieArray.forEach((cookieStr) => {
          const [cookiePart] = cookieStr.split(";");
          const [name, value] = cookiePart.split("=");
          if (name && value) {
            cookies.set(name.trim(), value.trim(), {
              httpOnly: true,
              maxAge: age,
              secure: true,
              sameSite: "lax",
              path: "/"
            });
          }
        });
      }
      const accessToken = response2.data.at;
      const payloadJson = Buffer.from(accessToken.split(".")[1], "base64").toString("utf-8");
      const payload = JSON.parse(payloadJson);
      const userRole = payload?.role;
      event.locals.accessToken = accessToken;
      event.locals.userRole = userRole;
      if (url.pathname === "/" && userRole && roleRoutes[userRole]) throw redirect(302, roleRoutes[userRole]);
      const routeEntry = Object.entries(protectedRoutes).find(
        ([route]) => url.pathname.startsWith(route)
      );
      if (routeEntry) {
        const requiredRoles = routeEntry[1];
        if (userRole && !requiredRoles.includes(userRole)) throw error(403, "Không có quyền truy cập");
      }
    } else {
      throw redirect(303, "/");
    }
  }
  const response = await resolve(event);
  return response;
};
export {
  handle
};
