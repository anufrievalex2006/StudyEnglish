package com.studyenglish.backend.dtos.responses;

import lombok.*;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TopicOptionResponse {
    private UUID id;
    private String text;
}
