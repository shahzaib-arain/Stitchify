package com.stitchify.module.ai.service;

import com.stitchify.module.ai.domain.AIGenerationEntity;
import com.stitchify.module.ai.dto.AIGenerationRequest;
import com.stitchify.module.ai.dto.AIGenerationResponse;
import com.stitchify.module.ai.repository.AIGenerationRepository;
import com.stitchify.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.UUID;

/**
 * Mock AI service implementation.
 * Returns pre-determined designs based on keyword matching in the prompt.
 *
 * Active when: app.ai.provider=mock (default for development)
 * Replace with OpenAIServiceImpl when: app.ai.provider=openai
 */
@Slf4j
@Service
@ConditionalOnProperty(name = "app.ai.provider", havingValue = "mock", matchIfMissing = true)
@RequiredArgsConstructor
public class MockAIServiceImpl implements AIService {

    private final AIGenerationRepository aiGenerationRepository;
    private final UserRepository         userRepository;

    // Mirrors the frontend mockAIResponses.ts exactly
    private static final Map<String, MockResponse> RESPONSES = Map.of(
        "dragon", new MockResponse(
            "Here's your Japanese tattoo-style dragon! I've used bold black linework with traditional irezumi techniques — coiled body, detailed scales, and a fierce expression. Applied to the front. You can mirror it for the back too!",
            "/designs/ai-generated/dragon.png"
        ),
        "minimal", new MockResponse(
            "Clean and minimal as requested. I've gone with a single-line geometric abstract — perfect for that 'less is more' luxury aesthetic. Applied to the front center.",
            "/designs/ai-generated/minimal.png"
        ),
        "typography", new MockResponse(
            "Your typography design is ready! I've used a bold condensed typeface with a slight vintage distress effect. Works great as a chest or back print.",
            "/designs/ai-generated/typography.png"
        ),
        "default", new MockResponse(
            "I've created your design based on your prompt. It's been applied to the front of your garment — you can resize, reposition, and rotate it using the controls. Want me to try a different style?",
            "/designs/ai-generated/default.png"
        )
    );

    @Override
    @Transactional
    public AIGenerationResponse generate(UUID userId, AIGenerationRequest request) {
        String prompt = request.getPrompt().toLowerCase();
        String key = "default";
        if (prompt.contains("dragon"))                         key = "dragon";
        else if (prompt.contains("minimal"))                   key = "minimal";
        else if (prompt.contains("text") || prompt.contains("typo")) key = "typography";

        MockResponse response = RESPONSES.getOrDefault(key, RESPONSES.get("default"));

        // Persist generation record
        AIGenerationEntity entity = AIGenerationEntity.builder()
                .user(userId != null ? userRepository.findById(userId).orElse(null) : null)
                .prompt(request.getPrompt())
                .style(request.getStyle())
                .productType(request.getProductType())
                .generatedImageUrl(response.imageUrl)
                .provider("mock")
                .status("completed")
                .build();
        AIGenerationEntity saved = aiGenerationRepository.save(entity);
        log.info("Mock AI generation id={} for prompt='{}'", saved.getId(), request.getPrompt());

        return AIGenerationResponse.builder()
                .id(saved.getId())
                .imageUrl(response.imageUrl)
                .prompt(request.getPrompt())
                .style(request.getStyle() != null ? request.getStyle() : "default")
                .message(response.message)
                .provider("mock")
                .createdAt(saved.getCreatedAt().toString())
                .build();
    }

    @Override
    public String getProviderName() {
        return "mock";
    }

    private record MockResponse(String message, String imageUrl) {}
}
