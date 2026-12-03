import { Level } from "@/shared/model/level";

export type PartOfSpeech = "NOUN" | "VERB" | "ADJECTIVE" | "ADVERB" | "PRONOUN" | "PREPOSITION" | "CONJUNCTION" | "INTERJECTION" | "OTHER"

export interface WordDto {
    id: string;
    engText: string;
    partOfSpeech: PartOfSpeech;
    transcription: string | null;
    audioUrl: string | null;
    level: Level;
    translations: string[];
}