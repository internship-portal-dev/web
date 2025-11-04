import { onDestroy, onMount } from 'svelte';
import { baseCallAPI, loadAPI } from '$lib';
import axios, { type AxiosRequestConfig } from 'axios';

export function useAPI() {
  const controllers = new Set<AbortController>();

  onDestroy(() => {
    controllers.forEach(c => c.abort('Component destroyed'));
    controllers.clear();
  });

  async function call<T = any>(
    method: string,
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const controller = new AbortController();
    controllers.add(controller);

    try {
      const response = await baseCallAPI.request<T>({
        method,
        url,
        data,
        ...config,
        signal: controller.signal
      });
      return response.data;
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      controllers.delete(controller);
    }
  }

  return {
    get: <T = any>(url: string, config?: AxiosRequestConfig) => 
      call<T>('get', url, undefined, config),
    post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
      call<T>('post', url, data, config),
    put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
      call<T>('put', url, data, config),
    delete: <T = any>(url: string, config?: AxiosRequestConfig) => 
      call<T>('delete', url, undefined, config),
    patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
      call<T>('patch', url, data, config),
    abortAll: () => {
      controllers.forEach(c => c.abort('Manual abort'));
      controllers.clear();
    }
  };
}

export function useSearchAPI(debounceMs: number = 300) {
  let currentController: AbortController | null = null;
  let debounceTimer: any;

  onDestroy(() => {
    currentController?.abort();
    clearTimeout(debounceTimer);
  });

  async function search<T = any>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    currentController?.abort('New search');
    
    return new Promise((resolve, reject) => {
      clearTimeout(debounceTimer);
      
      debounceTimer = setTimeout(async () => {
        currentController = new AbortController();
        
        try {
          const response = await baseCallAPI.get<T>(url, {
            params,
            ...config,
            signal: currentController.signal
          });
          resolve(response.data);
        } catch (error: any) {
          if (axios.isCancel(error) || error?.cancelled) {
            reject({ cancelled: true });
          } else {
            reject(error);
          }
        }
      }, debounceMs);
    });
  }

  return { search };
}

export function useSingleRequest() {
  let currentController: AbortController | null = null;
  let isProcessing = false;

  onDestroy(() => {
    currentController?.abort();
  });

  async function execute<T = any>(
    fn: (signal: AbortSignal) => Promise<T>
  ): Promise<T> {
    if (currentController) {
      currentController.abort('New request');
    }

    currentController = new AbortController();
    isProcessing = true;

    try {
      const result = await fn(currentController.signal);
      return result;
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      isProcessing = false;
      currentController = null;
    }
  }

  return { 
    execute,
    isProcessing: () => isProcessing
  };
}

export function useAPIWithTimeout(timeoutMs: number = 10000) {
  const controllers = new Set<AbortController>();

  onDestroy(() => {
    controllers.forEach(c => c.abort());
    controllers.clear();
  });

  async function call<T = any>(
    method: string,
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const controller = new AbortController();
    controllers.add(controller);

    const timeoutId = setTimeout(() => {
      controller.abort('Request timeout');
    }, timeoutMs);

    try {
      const response = await baseCallAPI.request<T>({
        method,
        url,
        data,
        ...config,
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      return response.data;
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true, timeout: error.message.includes('timeout') };
      }
      throw error;
    } finally {
      controllers.delete(controller);
    }
  }

  return {
    get: <T = any>(url: string, config?: AxiosRequestConfig) => 
      call<T>('get', url, undefined, config),
    post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
      call<T>('post', url, data, config)
  };
}

export function useTabAPI() {
  const tabControllers = new Map<string, AbortController>();

  onDestroy(() => {
    tabControllers.forEach(c => c.abort());
    tabControllers.clear();
  });

  async function loadTab<T = any>(
    tabId: string,
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const oldController = tabControllers.get(tabId);
    if (oldController) {
      oldController.abort('Tab switched');
    }

    const controller = new AbortController();
    tabControllers.set(tabId, controller);

    try {
      const response = await baseCallAPI.get<T>(url, {
        ...config,
        signal: controller.signal
      });
      return response.data;
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      tabControllers.delete(tabId);
    }
  }

  function cancelTab(tabId: string) {
    const controller = tabControllers.get(tabId);
    if (controller) {
      controller.abort('Tab cancelled');
      tabControllers.delete(tabId);
    }
  }

  return { loadTab, cancelTab };
}

export function useFileAPI() {
  let currentController: AbortController | null = null;
  let progress = 0;

  onDestroy(() => {
    currentController?.abort();
  });

  async function upload(
    url: string,
    file: File,
    onProgress?: (percent: number) => void
  ) {
    currentController = new AbortController();

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await baseCallAPI.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        signal: currentController.signal,
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          progress = percent;
          onProgress?.(percent);
        }
      });
      return response.data;
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      currentController = null;
      progress = 0;
    }
  }

  async function download(
    url: string,
    filename: string,
    onProgress?: (percent: number) => void
  ) {
    currentController = new AbortController();

    try {
      const response = await baseCallAPI.get(url, {
        responseType: 'blob',
        signal: currentController.signal,
        onDownloadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          progress = percent;
          onProgress?.(percent);
        }
      });

      const blob = new Blob([response.data]);
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      
      return response.data;
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      currentController = null;
      progress = 0;
    }
  }

  function cancel() {
    currentController?.abort('User cancelled');
    currentController = null;
  }

  return { upload, download, cancel, getProgress: () => progress };
}

export function usePollingAPI(intervalMs: number = 5000) {
  let controller: AbortController | null = null;
  let intervalId: any = null;

  onDestroy(() => {
    stop();
  });

  async function start<T = any>(
    url: string,
    callback: (data: T) => void,
    config?: AxiosRequestConfig
  ) {
    stop(); 

    const poll = async () => {
      controller = new AbortController();
      
      try {
        const response = await baseCallAPI.get<T>(url, {
          ...config,
          signal: controller.signal
        });
        callback(response.data);
      } catch (error: any) {
        if (!axios.isCancel(error) && !error?.cancelled) {
          console.error('Polling error:', error);
        }
      }
    };

    await poll();
    intervalId = setInterval(poll, intervalMs);
  }

  function stop() {
    if (controller) {
      controller.abort('Polling stopped');
      controller = null;
    }
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  return { start, stop };
}

export function useBatchAPI() {
  const controllers = new Set<AbortController>();

  onDestroy(() => {
    controllers.forEach(c => c.abort());
    controllers.clear();
  });

  async function executeAll<T = any>(
    requests: Array<{
      method: string;
      url: string;
      data?: any;
      config?: AxiosRequestConfig;
    }>
  ): Promise<T[]> {
    const controller = new AbortController();
    controllers.add(controller);

    try {
      const promises = requests.map(req =>
        baseCallAPI.request<T>({
          method: req.method,
          url: req.url,
          data: req.data,
          ...req.config,
          signal: controller.signal
        })
      );

      const responses = await Promise.all(promises);
      return responses.map(r => r.data);
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      controllers.delete(controller);
    }
  }

  async function executeAllSettled<T = any>(
    requests: Array<{
      method: string;
      url: string;
      data?: any;
      config?: AxiosRequestConfig;
    }>
  ) {
    const controller = new AbortController();
    controllers.add(controller);

    const promises = requests.map(async (req) => {
      try {
        const response = await baseCallAPI.request<T>({
          method: req.method,
          url: req.url,
          data: req.data,
          ...req.config,
          signal: controller.signal
        });
        return { status: 'fulfilled' as const, value: response.data };
      } catch (error: any) {
        if (axios.isCancel(error) || error?.cancelled) {
          return { status: 'rejected' as const, reason: { cancelled: true } };
        }
        return { status: 'rejected' as const, reason: error };
      }
    });

    const results = await Promise.allSettled(promises);
    controllers.delete(controller);
    
    return results.map(r => 
      r.status === 'fulfilled' ? r.value : r.reason
    );
  }

  function cancelAll() {
    controllers.forEach(c => c.abort('Batch cancelled'));
    controllers.clear();
  }

  return { executeAll, executeAllSettled, cancelAll };
}

export function useInfiniteScrollAPI() {
  let currentController: AbortController | null = null;
  let currentPage = 1;

  onDestroy(() => {
    currentController?.abort();
  });

  async function loadMore<T = any>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    currentController?.abort('New page load');
    
    currentController = new AbortController();

    try {
      const response = await baseCallAPI.get<T>(url, {
        params: { ...params, page: currentPage },
        ...config,
        signal: currentController.signal
      });
      
      currentPage++;
      return response.data;
    } catch (error: any) {
      if (axios.isCancel(error) || error?.cancelled) {
        throw { cancelled: true };
      }
      throw error;
    } finally {
      currentController = null;
    }
  }

  function reset() {
    currentController?.abort('Reset');
    currentController = null;
    currentPage = 1;
  }

  return { loadMore, reset, getCurrentPage: () => currentPage };
}