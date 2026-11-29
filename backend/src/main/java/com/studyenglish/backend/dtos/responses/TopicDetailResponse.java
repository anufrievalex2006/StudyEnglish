package com.studyenglish.backend.dtos.responses;

import com.studyenglish.backend.models.enums.Level;
import com.studyenglish.backend.models.enums.TopicStatus;
import com.studyenglish.backend.models.enums.TopicType;
import lombok.*;

import java.util.List;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TopicDetailResponse {
    private UUID id;
    private String title;
    private TopicType type;
    private Level level;
    private String theory;
    private TopicStatus status;
    private List<TopicExerciseResponse> exercises;
}
