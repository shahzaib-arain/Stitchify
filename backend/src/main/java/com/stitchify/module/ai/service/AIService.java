package com.stitchify.module.ai.service;

import com.stitchify.module.ai.dto.AIGenerationRequest;
import com.stitchify.module.ai.dto.AIGenerationResponse;

import java.util.UUID;

/**
 * AI Design Service interface.
 * Abstraction over AI providers (Mock → OpenAI → Stability AI → etc.).
 *
 * To plug in a real AI provider later:
 *   1. Implement this interface (e.g., OpenAIServiceImpl)
 *   2. Set @ConditionalOnProperty(name = "app.ai.provider", havingValue = "openai")
 *   3. Inject API key via env variable OPENAI_API_KEY
 *   4. Zero changes to business logic required.
 */
public interface AIService {

    /**
     * Generate a design image from a user's prompt.
     *
     * @param userId  the requesting user (may be null for guest)
     * @param request the generation request containing prompt, style, productType
     * @return the generation response with imageUrl and assistant message
     */
    AIGenerationResponse generate(UUID userId, AIGenerationRequest request);

    /**
     * Return the provider identifier (e.g. "mock", "openai").
     */
    String getProviderName();
}
