package com.stitchify.module.ai.repository;

import com.stitchify.module.ai.domain.UserPromptUsageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface UserPromptUsageRepository extends JpaRepository<UserPromptUsageEntity, UUID> {
}
