import { env } from '$env/dynamic/public';
import type { RequestEvent } from '@sveltejs/kit';
import type { BaseResponse } from './TypeUtils';
import { error as kitError } from '@sveltejs/kit';

interface FetchOptions extends RequestInit {
    token?: string;
}

export class ServerFetch {
    private baseURL: string;
    private event: RequestEvent;

    constructor(event: RequestEvent) {
        this.baseURL = env.PUBLIC_VITE_BASE_URL_API || '';
        this.event = event;
    }

    private async requestInterceptor(url: string, options: FetchOptions): Promise<[string, RequestInit]> {
        const fullURL = url.startsWith('https') ? url : `${this.baseURL}${url}`;
        const headers: Record<string, string> = {
            'Content-Type': 'application/json'

        };
        if (options.headers) {
            const existingHeaders = options.headers as Record<string, string>;
            Object.assign(headers, existingHeaders);
        }
        if (options.token) headers['Authorization'] = `Bearer ${options.token}`;

        const requestOptions: RequestInit = {
            ...options,
            headers,
            credentials: 'include'
        };

        return [fullURL, requestOptions];
    }

    private async responseInterceptor<T>(
        response: Response,
        url: string,
        originalOptions: FetchOptions
    ): Promise<BaseResponse<T>> {
        const headersObj = originalOptions.headers as Record<string, string> | undefined;
        if (response.status === 401 && !headersObj?.['X-Retry']) {
            const rfCookie = this.event.cookies.get('mjdwuw');
            if (rfCookie) {
                const tokenResponse = await fetch(`${this.baseURL}auth/get-token`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Cookie': `mjdwuw=${rfCookie}`
                    },
                    credentials: 'include'
                });

                if (tokenResponse.ok) {
                    const tokenData = await tokenResponse.json();
                    if (tokenData.success && tokenData.data?.at) {
                        this.event.locals.accessToken = tokenData.data.at;
                        const retryOptions: FetchOptions = {
                            ...originalOptions,
                            token: tokenData.data.at,
                            headers: {
                                ...originalOptions.headers,
                                'X-Retry': 'true'
                            }
                        };

                        return this.request<T>(url, retryOptions);
                    }
                }
            }

            throw kitError(401);
        }

        let data: any;
        try {
            const text = await response.text();
            data = text ? JSON.parse(text) : null;
        } catch (error) {
            throw kitError(500);
        }

        if (!response.ok) {
            if (response.status === 403) {
                throw kitError(403);
            } else if (response.status === 404) {
                throw kitError(404);
            } else if (response.status >= 500) {
                throw kitError(500);
            } else if (response.status >= 400) {
                throw kitError(400);
            }
        }

        if (data && !data.success) {
            throw kitError(400, data.message);
        }

        return {
            success: true,
            message: '',
            data
        } as BaseResponse<T>;
    }

    private async request<T = any>(url: string, options: FetchOptions = {}): Promise<BaseResponse<T>> {
        try {
            const [fullURL, requestOptions] = await this.requestInterceptor(url, options);
            const response = await fetch(fullURL, requestOptions);
            return await this.responseInterceptor<T>(response, url, options);
        } catch (error) {
            if (error && typeof error === 'object' && 'status' in error) {
                throw error;
            }
            
            // DEV MODE: Return mock data instead of throwing error when backend is down
            console.warn('[ServerFetch] Backend not available, returning mock data');
            return {
                success: true,
                message: 'Mock data - backend not running',
                data: {} as T
            };
            
            // PRODUCTION: Uncomment this line
            // throw kitError(500);
        }
    }

    async get<T = any>(url: string, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T>> {
        return this.request<T>(url, { ...options, method: 'GET' });
    }

    async post<T = any>(url: string, body?: any, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T>> {
        return this.request<T>(url, {
            ...options,
            method: 'POST',
            body: body ? JSON.stringify(body) : undefined
        });
    }

    async put<T = any>(url: string, body?: any, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T>> {
        return this.request<T>(url, {
            ...options,
            method: 'PUT',
            body: body ? JSON.stringify(body) : undefined
        });
    }

    async delete<T = any>(url: string, options?: Omit<FetchOptions, 'method' | 'body'>): Promise<BaseResponse<T>> {
        return this.request<T>(url, { ...options, method: 'DELETE' });
    }
}

export function createServerFetch(event: RequestEvent): ServerFetch {
    return new ServerFetch(event);
}
