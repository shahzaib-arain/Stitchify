package com.stitchify.module.product.repository;

import com.stitchify.module.product.domain.ProductEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<ProductEntity, UUID>, JpaSpecificationExecutor<ProductEntity> {

    Optional<ProductEntity> findBySlug(String slug);

    List<ProductEntity> findByCategorySlug(String categorySlug);

    List<ProductEntity> findByIsFeaturedTrueAndStatus(String status);

    @Query("SELECT p FROM ProductEntity p WHERE p.status = 'active' AND " +
           "(CAST(:category AS string) IS NULL OR LOWER(p.category.slug) = LOWER(CAST(:category AS string))) AND " +
           "(CAST(:search AS string) IS NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', CAST(:search AS string), '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', CAST(:search AS string), '%')))")
    List<ProductEntity> filterProducts(@Param("category") String category, @Param("search") String search);
}
