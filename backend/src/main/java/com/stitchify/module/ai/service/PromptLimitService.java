package com.stitchify.module.ai.service;

import com.stitchify.common.exception.PromptLimitExceededException;
import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.module.ai.domain.UserPromptUsageEntity;
import com.stitchify.module.ai.dto.PromptUsageDto;
import com.stitchify.module.ai.repository.UserPromptUsageRepository;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Manages the AI prompt limit per user.
 *
 * Strategy:
 * 1. Check in-memory ConcurrentHashMap cache for fast response (replaces Redis)
 * 2. Fall back to PostgreSQL if cache miss
 * 3. On increment: update both in-memory cache and PostgreSQL atomically
 * 4. Default limit: 3 free prompts per user (configurable via AI_PROMPT_LIMIT env)
 *
 * Note: The in-memory cache resets on server restart. For multi-instance deployments,
 * replace this with a distributed cache (Redis).
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PromptLimitService {

    private final UserPromptUsageRepository promptUsageRepository;
    private final UserRepository            userRepository;

    /** In-memory cache: userId → remaining prompts */
    private final ConcurrentHashMap<UUID, Integer> promptCache = new ConcurrentHashMap<>();

    @Value("${app.ai.prompt-limit:3}")
    private int defaultPromptLimit;

    /**
     * Get current prompt usage for a user.
     */
    @Transactional(readOnly = true)
    public PromptUsageDto getUsage(UUID userId) {
        UserPromptUsageEntity entity = getOrCreateEntity(userId);
        int remaining = Math.max(0, entity.getPromptsLimit() - entity.getPromptsUsed());
        return PromptUsageDto.builder()
                .promptsUsed(entity.getPromptsUsed())
                .promptsLimit(entity.getPromptsLimit())
                .promptsRemaining(remaining)
                .limitReached(remaining <= 0)
                .build();
    }

    /**
     * Check if the user can generate. Throws PromptLimitExceededException if limit reached.
     * Then increments usage atomically.
     */
    @Transactional
    public void checkAndIncrement(UUID userId) {
        UserPromptUsageEntity entity = getOrCreateEntity(userId);

        if (entity.getPromptsUsed() >= entity.getPromptsLimit()) {
            log.info("Prompt limit reached for userId={}", userId);
            throw new PromptLimitExceededException(entity.getPromptsUsed(), entity.getPromptsLimit());
        }

        entity.setPromptsUsed(entity.getPromptsUsed() + 1);
        entity.setLastPromptAt(Instant.now());
        promptUsageRepository.save(entity);

        // Update in-memory cache
        int remaining = Math.max(0, entity.getPromptsLimit() - entity.getPromptsUsed());
        promptCache.put(userId, remaining);

        log.debug("Prompt used: userId={}, used={}/{}", userId, entity.getPromptsUsed(), entity.getPromptsLimit());
    }

    /**
     * Get remaining prompts from in-memory cache first, then DB.
     */
    public int getRemainingFromCache(UUID userId) {
        Integer cached = promptCache.get(userId);
        if (cached != null) {
            return cached;
        }
        // Cache miss — query DB
        UserPromptUsageEntity entity = getOrCreateEntity(userId);
        int remaining = Math.max(0, entity.getPromptsLimit() - entity.getPromptsUsed());
        promptCache.put(userId, remaining);
        return remaining;
    }

    @Transactional
    private UserPromptUsageEntity getOrCreateEntity(UUID userId) {
        return promptUsageRepository.findById(userId).orElseGet(() -> {
            UserEntity user = userRepository.findById(userId)
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
            UserPromptUsageEntity newEntity = UserPromptUsageEntity.builder()
                    .userId(userId)
                    .user(user)
                    .promptsUsed(0)
                    .promptsLimit(defaultPromptLimit)
                    .build();
            return promptUsageRepository.save(newEntity);
        });
    }
}
