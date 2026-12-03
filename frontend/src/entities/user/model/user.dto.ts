export type UserRole = "STUDENT" | "TEACHER" | "ADMIN";

export interface UserDto {
    id: string;
    name: string;
    nickname: string;
    email: string;
    role: UserRole;
    createdAt: string;
}

export interface ProfileUpdateDto {
    name: string;
    nickname: string;
}

export interface RoleUpdateDto {
    role: UserRole;
}

export interface PasswordUpdateDto {
    currentPassword: string;
    newPassword: string;
}