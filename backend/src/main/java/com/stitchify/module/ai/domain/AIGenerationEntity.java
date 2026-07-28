package com.stitchify.module.ai.domain;

import com.stitchify.module.user.domain.UserEntity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "ai_generations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIGenerationEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private UserEntity user;

    @Column(nullable = false, columnDefinition = "text")
    private String prompt;

    private String style;

    @Column(name = "product_type")
    private String productType;

    @Column(name = "generated_image_url")
    private String generatedImageUrl;

    @Column(name = "generation_time_ms")
    private Long generationTimeMs;

    @Column(nullable = false, length = 50)
    @Builder.Default
    private String provider = "mock";

    @Column(precision = 10, scale = 4)
    @Builder.Default
    private BigDecimal cost = BigDecimal.ZERO;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String status = "completed"; // pending, completed, failed

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;
}
