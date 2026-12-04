import { api } from "@/shared/api/axiosInstance";
import { PlacementNextCreateDto, PlacementNextDto, PlacementResultDto } from "../model/placement.dto";

export interface IPlacementRepo {
    getLatestResults(): Promise<PlacementResultDto>;
    next(req: PlacementNextCreateDto): Promise<PlacementNextDto>;
}

class AxiosPlacementApi implements IPlacementRepo {
    async getLatestResults(): Promise<PlacementResultDto> {
        const res = await api.get<PlacementResultDto>("/placement/results/latest");
        return res.data;
    }
    async next(req: PlacementNextCreateDto): Promise<PlacementNextDto> {
        const res = await api.post<PlacementNextDto>("/placement/next", req);
        return res.data;
    }
}

export const placementRepo: IPlacementRepo = new AxiosPlacementApi();