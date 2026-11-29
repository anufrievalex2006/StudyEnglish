package com.studyenglish.backend.models.api;

import com.studyenglish.backend.models.enums.ExerciseType;
import com.studyenglish.backend.utilities.AnswerNormalizer;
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
@Table(name = "exercises")
public class Exercise {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ExerciseType type;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String prompt;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String explanation;
    @Column(nullable = false)
    private int position;
    @Column(name = "external_key", nullable = false)
    private String externalKey;
    @OneToMany(mappedBy = "exercise", cascade = CascadeType.ALL, orphanRemoval = true)
    @BatchSize(size = 50)
    private final List<ExerciseOption> options = new ArrayList<>();
    @OneToMany(mappedBy = "exercise", cascade = CascadeType.ALL, orphanRemoval = true)
    @BatchSize(size = 50)
    private final List<AcceptedAnswer> acceptedAnswers = new ArrayList<>();

    public void addOption(String text, boolean correct) {
        options.add(ExerciseOption.builder()
                .exercise(this)
                .text(text)
                .correct(correct)
                .build());
    }

    public void addAcceptedAnswer(String text) {
        acceptedAnswers.add(AcceptedAnswer.builder()
                .exercise(this)
                .text(text)
                .normalizedText(AnswerNormalizer.normalize(text))
                .build());
    }
}
