package com.studyenglish.backend.controllers;

import com.studyenglish.backend.dtos.responses.TopicDetailResponse;
import com.studyenglish.backend.dtos.responses.TopicSummaryResponse;
import com.studyenglish.backend.models.enums.Level;
import com.studyenglish.backend.models.enums.TopicType;
import com.studyenglish.backend.services.TopicService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/topics")
@RequiredArgsConstructor
public class TopicController {
    private final TopicService service;

    @GetMapping
    public List<TopicSummaryResponse> list(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) TopicType type,
            @RequestParam(required = false) Level level
    ) {
        return service.getTopics(getId(jwt), name, type, level);
    }

    @GetMapping("/{id}")
    public TopicDetailResponse get(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return service.getTopic(id, getId(jwt));
    }

    private static UUID getId(Jwt jwt) {
        return UUID.fromString(jwt.getSubject());
    }
}
