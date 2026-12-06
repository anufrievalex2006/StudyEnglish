import { useQuery } from "@tanstack/react-query";
import { TranslationQuery, translationRepo } from "../api/translationApi";

export const useSentences = (params: TranslationQuery = {}) => {
    const {data: sentences = [], isLoading, error} = useQuery({
        queryKey: ["sentences", params],
        queryFn: async () => {
            const res = await translationRepo.getSentences(params);
            return res;
        }
    });

    return {
        sentences,
        isLoading,
        error
    };
}