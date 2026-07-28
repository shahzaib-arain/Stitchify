package com.stitchify.module.sticker.repository;

import com.stitchify.module.sticker.domain.StickerEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface StickerRepository extends JpaRepository<StickerEntity, UUID> {

    List<StickerEntity> findByCategoryAndStatus(String category, String status);

    List<StickerEntity> findByStatus(String status);

    @Query("SELECT s FROM StickerEntity s WHERE s.status = 'active' AND " +
           "(:category = 'all' OR LOWER(s.category) = LOWER(CAST(:category AS string))) AND " +
           "(CAST(:search AS string) IS NULL OR LOWER(s.name) LIKE LOWER(CONCAT('%', CAST(:search AS string), '%')))")
    List<StickerEntity> filterStickers(@Param("category") String category, @Param("search") String search);
}
