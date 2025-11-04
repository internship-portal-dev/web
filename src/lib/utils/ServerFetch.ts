import { env } from '$env/dynamic/public';
import type { RequestEvent } from '@sveltejs/kit';
import { error as kitError } from '@sveltejs/kit';
import type { BaseResponse } from './TypeUtils';

interface FetchOptions extends RequestInit {
  token?: string;
}

export class ServerFetch {
  private readonly baseURL: string;
  private readonly event: RequestEvent;

  constructor(event: RequestEvent) {
    this.event = event;
    this.baseURL = env.PUBLIC_VITE_BASE_URL_API ?? '';
  }

  private buildUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    return `${this.baseURL}${path}`;
  }

  private buildRequestOptions(options: FetchOptions = {}): RequestInit {
    const headers = new Headers(options.headers ?? {});
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    if (options.token) headers.set('Authorization', `Bearer ${options.token}`);

    return {
      ...options,
      headers,
      credentials: options.credentials ?? 'include'
    };
  }

  private async handleResponse<T>(response: Response): Promise<BaseResponse<T> & { headers: Headers }> {
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
      const status = response.status;
      const message = data?.message ?? 'Unexpected server error';

      if (status === 401) throw kitError(401, message);
      if (status === 403) throw kitError(403, message);
      if (status === 404) throw kitError(404, message);
      if (status >= 500) throw kitError(500, message);
      throw kitError(status, message);
    }

    return { ...(data as BaseResponse<T>), headers: response.headers };
  }

  private async request<T>(url: string, options: FetchOptions = {}): Promise<BaseResponse<T> & { headers: Headers }> {
    const fullUrl = this.buildUrl(url);
    const requestOptions = this.buildRequestOptions(options);
    const response = await this.event.fetch(fullUrl, requestOptions);
    return this.handleResponse<T>(response);
  }

  get<T>(url: string, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T> & { headers: Headers }> {
    return this.request<T>(url, { ...options, method: 'GET' });
  }

  post<T>(url: string, body?: unknown, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T> & { headers: Headers }> {
    return this.request<T>(url, {
      ...options,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  }

  put<T>(url: string, body?: unknown, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T> & { headers: Headers }> {
    return this.request<T>(url, {
      ...options,
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  }

  delete<T>(url: string, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T> & { headers: Headers }> {
    return this.request<T>(url, { ...options, method: 'DELETE' });
  }
}

export function createServerFetch(event: RequestEvent): ServerFetch {
  return new ServerFetch(event);
}
