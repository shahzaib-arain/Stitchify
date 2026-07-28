package com.stitchify.module.user.repository;

import com.stitchify.module.user.domain.SavedDesignEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SavedDesignRepository extends JpaRepository<SavedDesignEntity, UUID> {

    List<SavedDesignEntity> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
