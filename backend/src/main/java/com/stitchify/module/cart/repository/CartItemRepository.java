package com.stitchify.module.cart.repository;

import com.stitchify.module.cart.domain.CartItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CartItemRepository extends JpaRepository<CartItemEntity, UUID> {

    List<CartItemEntity> findByUserId(UUID userId);

    List<CartItemEntity> findBySessionId(String sessionId);

    void deleteByUserId(UUID userId);

    void deleteBySessionId(String sessionId);
}
