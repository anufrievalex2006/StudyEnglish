import { Level } from "@/shared/model/level";
import { SentenceCheckTranslationCreateDto, SentenceCheckTranslationDto, SentenceDto } from "../model/translation.dto";
import { api } from "@/shared/api/axiosInstance";

export interface TranslationQuery {
    level?: Level;
    count?: number;
}

export interface ITranslationRepo {
    getSentences(params: TranslationQuery): Promise<SentenceDto[]>;
    checkTranslation(req: SentenceCheckTranslationCreateDto): Promise<SentenceCheckTranslationDto>;
}

class AxiosTranslationApi implements ITranslationRepo {
    async getSentences(params: TranslationQuery = {}): Promise<SentenceDto[]> {
        const res = await api.get<SentenceDto[]>("/translation/sentences", {params});
        return res.data;
    }
    async checkTranslation(req: SentenceCheckTranslationCreateDto): Promise<SentenceCheckTranslationDto> {
        const res = await api.post<SentenceCheckTranslationDto>("/translation/check", req);
        return res.data;
    }
}

export const translationRepo: ITranslationRepo = new AxiosTranslationApi();