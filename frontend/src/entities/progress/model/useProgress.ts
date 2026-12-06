import { useQuery } from "@tanstack/react-query"
import { progressRepo } from "../api/progressApi";

export const useProgress = () => {
    const {data: progress, isLoading, error} = useQuery({
        queryKey: ["progress"],
        queryFn: async () => {
            const res = await progressRepo.getProgress();
            return res;
        }
    });

    return {
        progress,
        isLoading,
        error
    };
}