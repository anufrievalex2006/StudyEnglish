import { useQuery } from "@tanstack/react-query";
import { placementRepo } from "../api/placementApi";

export const useLatestPlacementResult = () => {
    const {data: latestResult, isLoading, error} = useQuery({
        queryKey: ["placements", "latest"],
        queryFn: async () => {
            const res = await placementRepo.getLatestResults();
            return res;
        }
    });

    return {
        latestResult,
        isLoading,
        error
    };
}