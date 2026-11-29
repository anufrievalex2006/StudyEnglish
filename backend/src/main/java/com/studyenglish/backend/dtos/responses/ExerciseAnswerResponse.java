package com.studyenglish.backend.dtos.responses;

import com.studyenglish.backend.models.enums.TopicStatus;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ExerciseAnswerResponse {
    private boolean correct;
    private TopicStatus topicStatus;
    private String explanation;
    private String correctAnswer;

    public static ExerciseAnswerResponse success(TopicStatus status) {
        return new ExerciseAnswerResponse(
                true,
                status,
                null,
                null
        );
    }

    public static ExerciseAnswerResponse failure(String explanation, String correctAnswer) {
        return new ExerciseAnswerResponse(
                false,
                null,
                explanation,
                correctAnswer
        );
    }
}
