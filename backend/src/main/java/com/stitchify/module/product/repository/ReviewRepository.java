package com.stitchify.module.product.repository;

import com.stitchify.module.product.domain.ReviewEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ReviewRepository extends JpaRepository<ReviewEntity, UUID> {

    List<ReviewEntity> findByProductIdOrderByCreatedAtDesc(UUID productId);
}
