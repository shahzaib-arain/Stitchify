package com.stitchify.module.ai.service;

import com.stitchify.common.exception.PromptLimitExceededException;
import com.stitchify.module.ai.domain.UserPromptUsageEntity;
import com.stitchify.module.ai.repository.UserPromptUsageRepository;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class PromptLimitServiceTest {

    @Mock private UserPromptUsageRepository promptUsageRepository;
    @Mock private UserRepository            userRepository;

    @InjectMocks
    private PromptLimitService promptLimitService;

    private UUID userId;
    private UserPromptUsageEntity usage;

    @BeforeEach
    void setUp() {
        userId = UUID.randomUUID();
        UserEntity user = UserEntity.builder().id(userId).email("test@example.com").build();
        usage = UserPromptUsageEntity.builder()
                .userId(userId)
                .user(user)
                .promptsUsed(0)
                .promptsLimit(3)
                .build();
    }

    @Test
    @DisplayName("Should allow generation when under limit and increment prompt count")
    void checkAndIncrement_UnderLimit() {
        given(promptUsageRepository.findById(userId)).willReturn(Optional.of(usage));

        promptLimitService.checkAndIncrement(userId);

        verify(promptUsageRepository).save(any());
    }

    @Test
    @DisplayName("Should throw PromptLimitExceededException when 3 free prompts are exhausted")
    void checkAndIncrement_LimitExceeded() {
        usage.setPromptsUsed(3); // exhausted
        given(promptUsageRepository.findById(userId)).willReturn(Optional.of(usage));

        assertThatThrownBy(() -> promptLimitService.checkAndIncrement(userId))
                .isInstanceOf(PromptLimitExceededException.class)
                .hasMessageContaining("AI prompt limit reached");
    }
}
