package com.studyenglish.backend.dtos.responses;

import com.studyenglish.backend.models.enums.ExerciseType;
import lombok.*;

import java.util.List;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TopicExerciseResponse {
    private UUID id;
    private ExerciseType type;
    private String prompt;
    private int position;
    private boolean solved;
    private List<TopicOptionResponse> options;
}
