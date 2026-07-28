package com.stitchify.module.product.domain;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;

@Entity
@Table(name = "design_areas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DesignAreaEntity {

    @Id
    private String id; // e.g. 'front', 'back', 'left-sleeve'

    @Column(nullable = false)
    private String label;

    private BigDecimal width;
    private BigDecimal height;

    @Column(name = "pos_x")
    private BigDecimal posX;

    @Column(name = "pos_y")
    private BigDecimal posY;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "uv_region", columnDefinition = "jsonb")
    private String uvRegionJson;
}
