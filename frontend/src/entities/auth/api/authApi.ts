import { UserDto } from "@/entities/user";
import { LoginDto, RegisterDto } from "../model/auth.dto";
import { api } from "@/shared/api/axiosInstance";

export interface IAuthApi {
    register(req: RegisterDto): Promise<UserDto>;
    logout(): Promise<void>;
    login(req: LoginDto): Promise<UserDto>;
}

class AxiosAuthApi implements IAuthApi {
    async register(req: RegisterDto): Promise<UserDto> {
        const res = await api.post<UserDto>("/auth/register", req);
        return res.data;
    }
    async logout(): Promise<void> {
        await api.post("/auth/logout");
    }
    async login(req: LoginDto): Promise<UserDto> {
        const res = await api.post<UserDto>("/auth/login", req);
        return res.data;
    }
}

export const authApi: IAuthApi = new AxiosAuthApi();