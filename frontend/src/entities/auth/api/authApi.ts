import { UserDto } from "@/entities/user";
import { AuthResponse, LoginDto, RegisterDto } from "../model/auth.dto";
import { api } from "@/shared/api/axiosInstance";

export interface IAuthRepo {
    register(req: RegisterDto): Promise<UserDto>;
    logout(): Promise<void>;
    login(req: LoginDto): Promise<AuthResponse>;
}

class AxiosAuthApi implements IAuthRepo {
    async register(req: RegisterDto): Promise<UserDto> {
        const res = await api.post<UserDto>("/auth/register", req);
        return res.data;
    }
    async logout(): Promise<void> {
        await api.post("/auth/logout");
    }
    async login(req: LoginDto): Promise<AuthResponse> {
        const res = await api.post<AuthResponse>("/auth/login", req);
        return res.data;
    }
}

export const authRepo: IAuthRepo = new AxiosAuthApi();