import { authRepo, LoginDto } from "@/entities/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation"

export const useLogin = () => {
    const nav = useRouter();
    const queryClient = useQueryClient();

    const login = useMutation({
        mutationFn: (req: LoginDto) => authRepo.login(req),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profile"]
            });

            nav.push("/");
        }
    });

    return login;
}