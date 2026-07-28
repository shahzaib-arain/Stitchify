package com.stitchify.common.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Thrown when a user has exhausted their AI prompt limit.
 * Frontend intercepts this to redirect to premium upgrade page.
 */
@ResponseStatus(HttpStatus.TOO_MANY_REQUESTS)
public class PromptLimitExceededException extends RuntimeException {

    private final int promptsUsed;
    private final int promptsLimit;

    public PromptLimitExceededException(int promptsUsed, int promptsLimit) {
        super(String.format("AI prompt limit reached. Used %d of %d free generations.", promptsUsed, promptsLimit));
        this.promptsUsed  = promptsUsed;
        this.promptsLimit = promptsLimit;
    }

    public int getPromptsUsed()  { return promptsUsed; }
    public int getPromptsLimit() { return promptsLimit; }
}
