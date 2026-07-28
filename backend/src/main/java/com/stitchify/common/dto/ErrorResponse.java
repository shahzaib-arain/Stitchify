package com.stitchify.common.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Getter;

import java.time.Instant;
import java.util.List;
import java.util.Map;

/**
 * Standardized error response returned from GlobalExceptionHandler.
 */
@Getter
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponse {

    private final int                    status;
    private final String                 error;
    private final String                 message;
    private final String                 path;
    private final String                 timestamp;
    private final Map<String, List<String>> errors;   // field-level validation errors

    public static ErrorResponse of(int status, String error, String message, String path) {
        return ErrorResponse.builder()
                .status(status)
                .error(error)
                .message(message)
                .path(path)
                .timestamp(Instant.now().toString())
                .build();
    }

    public static ErrorResponse withFieldErrors(int status, String message, String path,
                                                 Map<String, List<String>> errors) {
        return ErrorResponse.builder()
                .status(status)
                .error("Validation Failed")
                .message(message)
                .path(path)
                .timestamp(Instant.now().toString())
                .errors(errors)
                .build();
    }
}
