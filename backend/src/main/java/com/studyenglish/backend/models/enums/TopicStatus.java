package com.studyenglish.backend.models.enums;

public enum TopicStatus {
    NOT_STARTED,
    IN_PROGRESS,
    COMPLETED;

    public static TopicStatus of(long solvedCount, long total) {
        if (solvedCount == 0)
            return NOT_STARTED;
        return solvedCount >= total ? COMPLETED : IN_PROGRESS;
    }
}
