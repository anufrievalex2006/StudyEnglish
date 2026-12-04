import { api } from "@/shared/api/axiosInstance";
import { ProgressDto } from "../model/progress.dto";

export interface IProgressRepo {
    getProgress(): Promise<ProgressDto>;
}

class AxiosProgressApi implements IProgressRepo {
    async getProgress(): Promise<ProgressDto> {
        const res = await api.get<ProgressDto>("/progress");
        return res.data;
    }
}

export const progressRepo: IProgressRepo = new AxiosProgressApi();