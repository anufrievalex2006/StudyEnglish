import { ExerciseDto, TopicStatus } from "@/entities/exercise";
import { Level } from "@/shared/model/level";

export type TopicType = "GRAMMAR" | "VOCABULARY";

export interface TopicSummaryDto {
    id: string;
    title: string;
    type: TopicType;
    level: Level;
    status: TopicStatus;
    solvedCount: number;
    totalCount: number;
}

export interface TopicDetailDto {
    id: string;
    title: string;
    type: TopicType;
    level: Level;
    theory: string;
    status: TopicStatus;
    exercises: ExerciseDto[];
}