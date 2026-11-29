package com.studyenglish.backend.dtos.responses;

import com.studyenglish.backend.models.enums.Level;
import com.studyenglish.backend.models.enums.TopicStatus;
import com.studyenglish.backend.models.enums.TopicType;
import lombok.*;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TopicSummaryResponse {
    private UUID id;
    private String title;
    private TopicType type;
    private Level level;
    private TopicStatus status;
    private long solvedCount;
    private long totalCount;
}
