package com.stitchify.module.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIGenerationRequest {

    @NotBlank(message = "Prompt is required")
    private String prompt;

    private String style;       // Optional style hint
    private String productType; // Optional product type context
}
