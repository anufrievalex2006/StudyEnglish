import { useQuery } from "@tanstack/react-query";
import { TrainerQuery, trainerRepo } from "../api/trainerApi";

export const useWordCards = (params: TrainerQuery = {}) => {
    const {data: cards = [], isLoading, error} = useQuery({
        queryKey: ["word-cards", params],
        queryFn: async () => {
            const res = await trainerRepo.getWordCards(params);
            return res;
        }
    });

    return {
        cards,
        isLoading,
        error
    };
}