package com.studyenglish.backend.models.api;

import com.studyenglish.backend.models.enums.Level;
import com.studyenglish.backend.models.enums.TopicType;
import lombok.*;
import jakarta.persistence.*;
import org.hibernate.annotations.BatchSize;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "topics")
public class Topic {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @Column(nullable = false, length = 200)
    private String title;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TopicType type;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 2)
    private Level level;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String theory;
    @Column(name = "external_key", nullable = false)
    private String externalKey;
    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL, orphanRemoval = true)
    @BatchSize(size = 50)
    @OrderBy("position")
    private final List<Exercise> exercises = new ArrayList<>();
}
