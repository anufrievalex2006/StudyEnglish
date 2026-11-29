package com.studyenglish.backend.controllers;

import com.studyenglish.backend.dtos.requests.learning.ExerciseAnswerDto;
import com.studyenglish.backend.dtos.responses.ExerciseAnswerResponse;
import com.studyenglish.backend.services.ExerciseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/exercises")
@RequiredArgsConstructor
public class ExerciseController {
    private final ExerciseService service;

    @PostMapping("/{id}/answer")
    public ExerciseAnswerResponse answer(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable UUID id,
            @Valid @RequestBody ExerciseAnswerDto req
    ) {
        return service.answer(id, req, getId(jwt));
    }

    private static UUID getId(Jwt jwt) {
        return UUID.fromString(jwt.getSubject());
    }
}
