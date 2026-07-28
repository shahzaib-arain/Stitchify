package com.stitchify.module.storage.repository;

import com.stitchify.module.storage.domain.UploadedDesignEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface UploadedDesignRepository extends JpaRepository<UploadedDesignEntity, UUID> {

    List<UploadedDesignEntity> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
