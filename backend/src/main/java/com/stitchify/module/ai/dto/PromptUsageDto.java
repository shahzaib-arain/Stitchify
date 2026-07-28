package com.stitchify.module.ai.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PromptUsageDto {

    private int    promptsUsed;
    private int    promptsLimit;
    private int    promptsRemaining;
    private boolean limitReached;
}
