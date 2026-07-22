import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { env } from './env';

export const apiClient: AxiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Generate/forward client requestId or trace headers if needed
    config.headers['X-Client-Timestamp'] = new Date().toISOString();
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // Standardize error payload extraction
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object' &&
      responseData !== null &&
      'error' in responseData &&
      typeof responseData.error === 'object' &&
      responseData.error !== null &&
      'message' in responseData.error &&
      typeof responseData.error.message === 'string'
        ? responseData.error.message
        : error.message;
    // eslint-disable-next-line no-console
    console.error(`[API Error]: ${serverMessage}`, {
      status: error.response?.status,
      url: error.config?.url,
    });
    return Promise.reject(error);
  }
);
