import { useQuery } from "@tanstack/react-query";
import { WordQuery, wordRepo } from "../api/wordApi";

export const useSearchWords = (params: WordQuery) => {
    const {data: words, isLoading, error} = useQuery({
        queryKey: ["words", params.query],
        queryFn: async () => {
            const res = await wordRepo.search(params);
            return res;
        },
        enabled: !!params.query,
        retry: false
    });

    return {
        words,
        isLoading,
        error
    };
}