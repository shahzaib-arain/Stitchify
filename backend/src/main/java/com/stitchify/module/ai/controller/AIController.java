package com.stitchify.module.ai.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.ai.dto.AIGenerationRequest;
import com.stitchify.module.ai.dto.AIGenerationResponse;
import com.stitchify.module.ai.dto.PromptUsageDto;
import com.stitchify.module.ai.service.AIService;
import com.stitchify.module.ai.service.PromptLimitService;
import com.stitchify.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
@Tag(name = "AI Designer", description = "Stitch AI endpoints for design generation and prompt limit management")
public class AIController {

    private final AIService          aiService;
    private final PromptLimitService promptLimitService;

    @PostMapping("/generate")
    @Operation(summary = "Generate an AI design image from a text prompt (enforces 3-prompt limit)")
    public ResponseEntity<ApiResponse<AIGenerationResponse>> generate(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody AIGenerationRequest request) {

        // Check and increment limit BEFORE generation (throws 429 if limit reached)
        if (principal != null) {
            promptLimitService.checkAndIncrement(principal.getId());
        }

        AIGenerationResponse result = aiService.generate(
                principal != null ? principal.getId() : null,
                request);

        return ResponseEntity.ok(ApiResponse.success("Design generated successfully", result));
    }

    @GetMapping("/usage")
    @Operation(summary = "Get current AI prompt usage and remaining count for authenticated user")
    public ResponseEntity<ApiResponse<PromptUsageDto>> getUsage(
            @AuthenticationPrincipal UserPrincipal principal) {
        PromptUsageDto usage = promptLimitService.getUsage(principal.getId());
        return ResponseEntity.ok(ApiResponse.success(usage));
    }
}
