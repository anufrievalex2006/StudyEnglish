import { PartOfSpeech } from "@/entities/word";
import { Level } from "@/shared/model/level";

export type Direction = "ENG_TO_RUS" | "RUS_TO_ENG";

export interface TrainerCardDto {
    id: string;
    direction: Direction;
    prompt: string;
    transcription: string | null;
    partOfSpeech: PartOfSpeech;
    level: Level;
    options: string[];
}

export interface WordCheckDto {
    correct: boolean;
    correctAnswer: string | null;
    translations: string[] | null;
}

export interface WordCheckCreateDto {
    wordId: string;
    direction: Direction;
    answer: string;
}