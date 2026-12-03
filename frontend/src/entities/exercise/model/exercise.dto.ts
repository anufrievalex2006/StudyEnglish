export type TopicStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
export type ExerciseType = "CHOICE" | "GAP_FILL" | "TRANSLATION";

export interface ExerciseAnswerDto {
    correct: boolean;
    topicStatus: TopicStatus | null;
    explanation: string | null;
    correctAnswer: string | null;
}

export interface ExerciseAnswerCreateDto {
    optionId: string;
    text: string;
}

export interface ExerciseDto {
    id: string;
    type: ExerciseType;
    prompt: string;
    position: number;
    solved: boolean;
    options: TopicOptionDto[] | null;
}

export interface TopicOptionDto {
    id: string;
    text: string;
}