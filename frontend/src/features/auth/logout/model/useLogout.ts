import { authRepo } from "@/entities/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation"

export const useLogout = () => {
    const nav = useRouter();
    const queryClient = useQueryClient();

    const logout = useMutation({
        mutationFn: () => authRepo.logout(),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profile"]
            });

            nav.push("/login");
        }
    });

    return logout;
}