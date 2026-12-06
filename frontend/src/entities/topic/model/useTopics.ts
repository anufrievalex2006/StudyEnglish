import { useQuery } from "@tanstack/react-query";
import { TopicQuery, topicRepo } from "../api/topicApi";

export const useTopics = (params: TopicQuery = {}) => {
    const {data: topics = [], isLoading, error} = useQuery({
        queryKey: ["topics", params],
        queryFn: async () => {
            const res = await topicRepo.getTopics(params);
            return res;
        }
    });

    return {
        topics,
        isLoading,
        error
    }
}