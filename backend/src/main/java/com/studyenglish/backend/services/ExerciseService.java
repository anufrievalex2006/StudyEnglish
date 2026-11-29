package com.studyenglish.backend.services;

import com.studyenglish.backend.dtos.requests.learning.ExerciseAnswerDto;
import com.studyenglish.backend.dtos.responses.ExerciseAnswerResponse;
import com.studyenglish.backend.exceptions.ApiException;
import com.studyenglish.backend.models.api.AcceptedAnswer;
import com.studyenglish.backend.models.api.Exercise;
import com.studyenglish.backend.models.api.ExerciseOption;
import com.studyenglish.backend.models.api.SolvedExercise;
import com.studyenglish.backend.models.enums.ExerciseType;
import com.studyenglish.backend.models.enums.TopicStatus;
import com.studyenglish.backend.repos.ExerciseRepo;
import com.studyenglish.backend.repos.SolvedExerciseRepo;
import com.studyenglish.backend.repos.UserRepo;
import com.studyenglish.backend.utilities.AnswerNormalizer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
@Transactional
@RequiredArgsConstructor
public class ExerciseService {
    private final ExerciseRepo exercises;
    private final SolvedExerciseRepo solved;
    private final UserRepo users;

    public ExerciseAnswerResponse answer(UUID id, ExerciseAnswerDto req, UUID userId) {
        Exercise e = exercises.findById(id)
                .orElseThrow(() -> ApiException.notFound("Задание не найдено"));

        boolean isCorrect;
        String correctAnswer;
        if (e.getType() == ExerciseType.CHOICE) {
            if (req.getOptionId() == null)
                throw ApiException.badRequest("Для задания с выбором варианта нужно передать optionId");

            ExerciseOption chosen = e.getOptions().stream()
                    .filter(o -> o.getId().equals(req.getOptionId()))
                    .findFirst()
                    .orElseThrow(() -> ApiException.badRequest("Вариант не принадлежит заданию"));
            isCorrect = chosen.isCorrect();
            correctAnswer = e.getOptions().stream()
                    .filter(ExerciseOption::isCorrect)
                    .map(ExerciseOption::getText)
                    .findFirst()
                    .orElse("-");
        } else {
            if (req.getText() == null || req.getText().isBlank())
                throw ApiException.badRequest("Для задания типа " + e.getType() + " нужно передать text");

            String norm = AnswerNormalizer.normalize(req.getText());
            isCorrect = e.getAcceptedAnswers().stream()
                    .anyMatch(a -> a.getNormalizedText().equals(norm));
            correctAnswer = e.getAcceptedAnswers().stream()
                    .map(AcceptedAnswer::getText)
                    .findFirst()
                    .orElse("-");
        }

        if (!isCorrect)
            return ExerciseAnswerResponse.failure(e.getExplanation(), correctAnswer);
        if (!solved.existsByUserIdAndExerciseId(userId, id))
            solved.save(SolvedExercise.builder()
                    .user(users.getReferenceById(userId))
                    .exercise(e)
                    .solvedAt(Instant.now())
                    .build());

        TopicStatus status = TopicStatus.of(
                solved.countByUserAndTopic(userId, e.getTopic().getId()),
                exercises.countByTopicId(e.getTopic().getId())
        );
        return ExerciseAnswerResponse.success(status);
    }
}
