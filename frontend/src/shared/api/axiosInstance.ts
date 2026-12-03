import Axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

interface AuthTokensDto {
    accessToken: string;
    expiresIn: number;
}

interface ApiError {
    status: number;
    code: string;
    message: string;
    path?: string;
    fieldErrors?: Record<string, string>;
}

export const api = Axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api",
    withCredentials: true
});

const ACCESS_TOKEN_KEY = "accessToken";

export const getAccessToken = (): string | null => {
    if (typeof window === "undefined")
        return null;

    return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export const setAccessToken = (token: string): void => {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export const clearAccessToken = (): void => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
}

api.interceptors.request.use(config => {
    const token = getAccessToken();
    if (token)
        config.headers.Authorization = `Bearer ${token}`;
    return config;
});

let refreshPromise: Promise<string | null> | null = null;

const refreshAccessToken = async (): Promise<string | null> => {
    try {
        const res = await Axios.post<AuthTokensDto>("/auth/refresh", null, {
            baseURL: api.defaults.baseURL,
            withCredentials: true
        });
        setAccessToken(res.data.accessToken);
        return res.data.accessToken;
    }
    catch {
        return null;
    }
}

api.interceptors.response.use(res => res, async (e: AxiosError) => {
    const config = e.config as (InternalAxiosRequestConfig & {_retried?: boolean}) | undefined;
    const status = e.response?.status;
    const code = (e.response?.data as ApiError | undefined)?.code;
    
    const canRetry = config !== undefined && !config._retried && status === 401 && code === "INVALID_TOKEN" && !config.url?.includes("/auth/");
    if (!canRetry)
        throw e;

    config._retried = true;

    refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null;
    });
    const newToken = await refreshPromise;
    if (newToken === null) {
        clearAccessToken();
        window.dispatchEvent(new Event("session-expired"));
        throw e;
    }
    return api.request(config);
});