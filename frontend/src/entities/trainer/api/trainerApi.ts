import { Level } from "@/shared/model/level";
import { TrainerCardDto, WordCheckCreateDto, WordCheckDto } from "../model/trainer.dto";
import { api } from "@/shared/api/axiosInstance";

export interface TrainerQuery {
    level?: Level;
    count?: number;
}

export interface ITrainerRepo {
    getWordCards(params: TrainerQuery): Promise<TrainerCardDto[]>;
    checkWord(req: WordCheckCreateDto): Promise<WordCheckDto>;
}

class AxiosTrainerApi implements ITrainerRepo {
    async getWordCards(params: TrainerQuery = {}): Promise<TrainerCardDto[]> {
        const res = await api.get<TrainerCardDto[]>("/trainer/words", {params});
        return res.data;
    }
    async checkWord(req: WordCheckCreateDto): Promise<WordCheckDto> {
        const res = await api.post<WordCheckDto>("/trainer/words/check", req);
        return res.data;
    }
}

export const trainerRepo: ITrainerRepo = new AxiosTrainerApi();