package com.stitchify.module.product.repository;

import com.stitchify.module.product.domain.DesignAreaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DesignAreaRepository extends JpaRepository<DesignAreaEntity, String> {
}
