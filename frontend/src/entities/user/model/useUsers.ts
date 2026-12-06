import { useQuery } from "@tanstack/react-query";
import { AdminUserQuery, userRepo } from "../api/userApi";

export const useUsers = (params: AdminUserQuery = {}) => {
    const {data: users, isLoading, error} = useQuery({
        queryKey: ["users"],
        queryFn: async () => {
            const res = await userRepo.getUsers(params);
            return res;
        }
    });

    return {
        users,
        isLoading,
        error
    };
}