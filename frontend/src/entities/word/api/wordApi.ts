import { PagedList } from "@/entities/paged";
import { WordDto } from "../model/word.dto";
import { api } from "@/shared/api/axiosInstance";

export interface WordQuery {
    query: string;
    page?: number;
    size?: number;
}

export interface IWordRepo {
    search(params: WordQuery): Promise<PagedList<WordDto>>;
}

class AxiosWordApi implements IWordRepo {
    async search(params: WordQuery): Promise<PagedList<WordDto>> {
        const res = await api.get<PagedList<WordDto>>("/dictionary/words", {params});
        return res.data;
    }
}

export const wordRepo: IWordRepo = new AxiosWordApi();