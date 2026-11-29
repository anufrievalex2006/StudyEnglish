package com.studyenglish.backend.repos;

import com.studyenglish.backend.models.api.Topic;
import com.studyenglish.backend.models.enums.Level;
import com.studyenglish.backend.models.enums.TopicType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface TopicRepo extends JpaRepository<Topic, UUID> {
    @Query("""
            select t from Topic t
            where (:name is null or lower(t.title) like lower(:name) escape '!')
              and (:type is null or t.type = :type)
              and (:level is null or t.level = :level)
            order by t.level asc, t.title asc
            """)
    List<Topic> search(@Param("name") String name, @Param("type") TopicType type, @Param("level") Level level);
}
