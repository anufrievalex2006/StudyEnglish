import { Level } from "@/shared/model/level";

export interface SentenceDto {
    id: string;
    rusText: string;
    level: Level;
}

export interface SentenceCheckTranslationDto {
    correct: boolean;
    correctAnswer: string | null;
    explanation: string | null;
}

export interface SentenceCheckTranslationCreateDto {
    sentenceId: string;
    answer: string;
}