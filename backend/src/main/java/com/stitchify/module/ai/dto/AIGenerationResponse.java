package com.stitchify.module.ai.dto;

import lombok.*;

import java.util.UUID;

/**
 * AI generation response matching frontend AIGenerationResponse + AIMessage interfaces.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIGenerationResponse {

    private UUID   id;
    private String imageUrl;
    private String prompt;
    private String style;
    private String message;      // AI assistant message shown in chat
    private String provider;
    private String createdAt;
}
