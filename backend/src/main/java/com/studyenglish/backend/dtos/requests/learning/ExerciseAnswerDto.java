package com.studyenglish.backend.dtos.requests.learning;

import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ExerciseAnswerDto {
    private UUID optionId;
    @Size(max = 300, message = "Ответ не может быть длиннее 300 символов")
    private String text;
}
