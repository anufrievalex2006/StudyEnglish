import { authRepo, RegisterDto } from "@/entities/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation";

export const useRegister = () => {
    const nav = useRouter();
    const queryClient = useQueryClient();

    const register = useMutation({
        mutationFn: (req: RegisterDto) => authRepo.register(req),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profile"]
            });

            nav.push("/");
        }
    });

    return register;
}