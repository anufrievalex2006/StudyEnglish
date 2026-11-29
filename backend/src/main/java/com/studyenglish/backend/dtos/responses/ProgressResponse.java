package com.studyenglish.backend.dtos.responses;

import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProgressResponse {
    private long totalTopics;
    private long completedTopics;
    private long inProgressTopics;
    private long notStartedTopics;
}
