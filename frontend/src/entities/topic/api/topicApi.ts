import { Level } from "@/shared/model/level";
import { TopicDetailDto, TopicSummaryDto, TopicType } from "../model/topic.dto";
import { api } from "@/shared/api/axiosInstance";

export interface TopicQuery {
    name?: string;
    type?: TopicType;
    level?: Level;
}

export interface ITopicRepo {
    getTopics(params: TopicQuery): Promise<TopicSummaryDto[]>;
    getTopic(id: string): Promise<TopicDetailDto>;
}

class AxiosTopicApi implements ITopicRepo {
    async getTopics(params: TopicQuery = {}): Promise<TopicSummaryDto[]> {
        const res = await api.get<TopicSummaryDto[]>("/topics", {params});
        return res.data;
    }
    async getTopic(id: string): Promise<TopicDetailDto> {
        const res = await api.get<TopicDetailDto>(`/topics/${id}`);
        return res.data;
    }
}

export const topicRepo: ITopicRepo = new AxiosTopicApi();