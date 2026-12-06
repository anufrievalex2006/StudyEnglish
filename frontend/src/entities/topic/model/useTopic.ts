import { useQuery } from "@tanstack/react-query"
import { topicRepo } from "../api/topicApi"

export const useTopic = (id: string) => {
    const {data: topic, isLoading, error} = useQuery({
        queryKey: ["topics", id],
        queryFn: async () => {
            const res = await topicRepo.getTopic(id);
            return res;
        },
        enabled: !!id,
        retry: false
    });

    return {
        topic,
        isLoading,
        error
    };
}