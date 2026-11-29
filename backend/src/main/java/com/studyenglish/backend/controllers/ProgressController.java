package com.studyenglish.backend.controllers;

import com.studyenglish.backend.dtos.responses.ProgressResponse;
import com.studyenglish.backend.services.TopicService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {
    private final TopicService service;

    @GetMapping
    public ProgressResponse progress(@AuthenticationPrincipal Jwt jwt) {
        return service.getProgress(UUID.fromString(jwt.getSubject()));
    }
}
