package com.studyenglish.backend.services;

import com.studyenglish.backend.dtos.responses.*;
import com.studyenglish.backend.exceptions.ApiException;
import com.studyenglish.backend.models.api.Topic;
import com.studyenglish.backend.models.enums.ExerciseType;
import com.studyenglish.backend.models.enums.Level;
import com.studyenglish.backend.models.enums.TopicStatus;
import com.studyenglish.backend.models.enums.TopicType;
import com.studyenglish.backend.repos.ExerciseRepo;
import com.studyenglish.backend.repos.SolvedExerciseRepo;
import com.studyenglish.backend.repos.TopicRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class TopicService {
    private final TopicRepo topics;
    private final ExerciseRepo exercises;
    private final SolvedExerciseRepo solved;

    public List<TopicSummaryResponse> getTopics(UUID userId, String name, TopicType type, Level level) {
        List<Topic> found = topics.search(likePattern(name), type, level);
        Map<UUID, Long> totals = toCountMap(exercises.countByTopic());
        Map<UUID, Long> solvedCounts = toCountMap(solved.countByTopicForUser(userId));

        return found.stream()
                .map(t -> {
                    long total = totals.getOrDefault(t.getId(), 0L);
                    long solvedCount = solvedCounts.getOrDefault(t.getId(), 0L);
                    return new TopicSummaryResponse(
                            t.getId(),
                            t.getTitle(),
                            t.getType(),
                            t.getLevel(),
                            TopicStatus.of(solvedCount, total),
                            solvedCount,
                            total
                    );
                })
                .toList();
    }

    public TopicDetailResponse getTopic(UUID id, UUID userId) {
        Topic t = topics.findById(id)
                .orElseThrow(() -> ApiException.notFound("Тема не найдена"));

        Set<UUID> solvedIds = new HashSet<>(solved.findSolvedExerciseIdsInTopic(userId, id));
        List<TopicExerciseResponse> exerciseList = t.getExercises().stream()
                .map(e -> new TopicExerciseResponse(
                        e.getId(),
                        e.getType(),
                        e.getPrompt(),
                        e.getPosition(),
                        solvedIds.contains(e.getId()),
                        e.getType() == ExerciseType.CHOICE
                        ? e.getOptions().stream()
                                .map(o -> new TopicOptionResponse(
                                        o.getId(),
                                        o.getText()
                                ))
                                .toList()
                                : null
                ))
                .toList();
        long kSolved = exerciseList.stream()
                .filter(TopicExerciseResponse::isSolved)
                .count();
        return new TopicDetailResponse(
                t.getId(),
                t.getTitle(),
                t.getType(),
                t.getLevel(),
                t.getTheory(),
                TopicStatus.of(kSolved, exerciseList.size()),
                exerciseList
        );
    }

    public ProgressResponse getProgress(UUID userId) {
        Map<UUID, Long> totals = toCountMap(exercises.countByTopic());
        Map<UUID, Long> solvedCounts = toCountMap(solved.countByTopicForUser(userId));
        List<Topic> all = topics.findAll();

        long notStarted = 0, inProgress = 0, completed = 0;
        for (Topic t : all) {
            long total = totals.getOrDefault(t.getId(), 0L);
            long solvedCount = solvedCounts.getOrDefault(t.getId(), 0L);
            switch (TopicStatus.of(solvedCount, total)) {
                case NOT_STARTED -> notStarted++;
                case IN_PROGRESS -> inProgress++;
                case COMPLETED -> completed++;
            }
        }
        return new ProgressResponse(
                all.size(),
                completed,
                inProgress,
                notStarted
        );
    }

    private static Map<UUID, Long> toCountMap(List<Object[]> rows) {
        return rows.stream()
                .collect(Collectors.toMap(r -> (UUID) r[0], r -> (Long) r[1]));
    }

    private static String likePattern(String name) {
        if (name == null || name.isBlank())
            return "%";

        String esc = name.trim()
                .replace("!", "!!")
                .replace("%", "!%")
                .replace("_", "!_");
        return "%" + esc + "%";
    }
}
