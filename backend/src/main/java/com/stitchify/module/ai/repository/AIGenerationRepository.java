package com.stitchify.module.ai.repository;

import com.stitchify.module.ai.domain.AIGenerationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AIGenerationRepository extends JpaRepository<AIGenerationEntity, UUID> {

    List<AIGenerationEntity> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
