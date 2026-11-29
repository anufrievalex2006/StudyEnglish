package com.studyenglish.backend.repos;

import com.studyenglish.backend.models.api.SolvedExercise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface SolvedExerciseRepo extends JpaRepository<SolvedExercise, UUID> {
    boolean existsByUserIdAndExerciseId(UUID userId, UUID exerciseId);

    @Query("""
            select se.exercise.id from SolvedExercise se
            where se.user.id = :userId and se.exercise.topic.id = :topicId
            """)
    List<UUID> findSolvedExerciseIdsInTopic(@Param("userId") UUID userId, @Param("topicId") UUID topicId);

    @Query("select se.exercise.topic.id, count(se) from SolvedExercise se where se.user.id = :userId group by se.exercise.topic.id")
    List<Object[]> countByTopicForUser(@Param("userId") UUID userId);

    @Query("select count(se) from SolvedExercise se where se.user.id = :userId and se.exercise.topic.id = :topicId")
    long countByUserAndTopic(@Param("userId") UUID userId, @Param("topicId") UUID topicId);
}
