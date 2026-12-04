import { api } from "@/shared/api/axiosInstance";
import { ExerciseAnswerCreateDto, ExerciseAnswerDto } from "../model/exercise.dto";

export interface IExerciseRepo {
    answer(exerciseId: string, req: ExerciseAnswerCreateDto): Promise<ExerciseAnswerDto>;
}

class AxiosExerciseApi implements IExerciseRepo {
    async answer(exerciseId: string, req: ExerciseAnswerCreateDto): Promise<ExerciseAnswerDto> {
        const res = await api.post<ExerciseAnswerDto>(`/exercises/${exerciseId}/answer`, req);
        return res.data;
    }
}

export const exerciseRepo: IExerciseRepo = new AxiosExerciseApi();