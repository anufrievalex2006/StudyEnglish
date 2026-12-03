export interface RegisterDto {
    name: string;
    nickname: string;
    email: string;
    password: string;
}

export interface LoginDto {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface AuthResponse {
    accessToken: string;
    expiresIn: number;
}