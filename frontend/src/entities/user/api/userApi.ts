import { api } from "@/shared/api/axiosInstance";
import { PasswordUpdateDto, ProfileUpdateDto, RoleUpdateDto, UserDto, UserRole } from "../model/user.dto";
import { PagedList } from "@/entities/paged";

export interface AdminUserQuery {
    name?: string;
    role?: UserRole;
    page?: number;
    size?: number;
}

export interface IUserRepo {
    getProfile(): Promise<UserDto>;
    updateProfile(req: ProfileUpdateDto): Promise<UserDto>;
    updatePassword(req: PasswordUpdateDto): Promise<void>;

    getUsers(params: AdminUserQuery): Promise<PagedList<UserDto>>;
    updateRole(userId: string, req: RoleUpdateDto): Promise<UserDto>;
}

class AxiosUserApi implements IUserRepo {
    async getProfile(): Promise<UserDto> {
        const res = await api.get<UserDto>("/users/me");
        return res.data;
    }
    async updateProfile(req: ProfileUpdateDto): Promise<UserDto> {
        const res = await api.patch<UserDto>("/users/me", req);
        return res.data;
    }
    async updatePassword(req: PasswordUpdateDto): Promise<void> {
        await api.put<UserDto>("/users/me/password", req);
    }

    async getUsers(params: AdminUserQuery = {}): Promise<PagedList<UserDto>> {
        const res = await api.get<PagedList<UserDto>>("/admin/users", {params});
        return res.data;
    }
    async updateRole(userId: string, req: RoleUpdateDto): Promise<UserDto> {
        const res = await api.patch<UserDto>(`/admin/users/${userId}/role`, req);
        return res.data;
    }
}

export const userRepo: IUserRepo = new AxiosUserApi();