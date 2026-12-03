import { Level } from "@/shared/model/level";

export interface PlacementQuestionDto {
    id: string;
    text: string;
    options: PlacementOptionDto[];
}

export interface PlacementOptionDto {
    id: string;
    text: string;
}

export interface PlacementAnswerDto {
    questionId: string;
    optionId: string;
}

export interface PlacementNextDto {
    done: boolean;
    number: number | null;
    question: PlacementQuestionDto | null;
    level: Level | null;
    correct: number | null;
    total: number | null;
}

export interface PlacementNextCreateDto {
    answers: PlacementAnswerDto[];
}

export interface PlacementResultDto {
    level: Level;
    correct: number;
    total: number;
    completedAt: string;
}