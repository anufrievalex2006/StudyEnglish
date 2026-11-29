package com.studyenglish.backend.repos;

import com.studyenglish.backend.models.api.Exercise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface ExerciseRepo extends JpaRepository<Exercise, UUID> {
    long countByTopicId(UUID topicId);

    @Query("select e.topic.id, count(e) from Exercise e group by e.topic.id")
    List<Object[]> countByTopic();
}
