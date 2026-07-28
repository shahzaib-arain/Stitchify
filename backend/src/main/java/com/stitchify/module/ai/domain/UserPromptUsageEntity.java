package com.stitchify.module.ai.domain;

import com.stitchify.module.user.domain.UserEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "user_prompt_usages")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserPromptUsageEntity {

    @Id
    private UUID userId;

    @MapsId
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private UserEntity user;

    @Column(name = "prompts_used", nullable = false)
    @Builder.Default
    private int promptsUsed = 0;

    @Column(name = "prompts_limit", nullable = false)
    @Builder.Default
    private int promptsLimit = 3;

    @Column(name = "last_prompt_at")
    private Instant lastPromptAt;
}
