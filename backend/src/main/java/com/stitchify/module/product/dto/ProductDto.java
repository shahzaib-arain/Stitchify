package com.stitchify.module.product.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDto {

    private UUID   id;
    private String slug;
    private String name;
    private String tagline;
    private String description;
    private String category; // e.g. "shirts", "hoodies", "polos", "pants", "joggers", "caps"
    private BigDecimal price;
    private BigDecimal compareAtPrice;
    private String currency;
    private List<String> sizes; // e.g. ["S", "M", "L", "XL"]
    private List<ProductColorDto> colors;
    private List<String> images; // image URLs array
    private String modelPath;
    private List<DesignAreaDto> designAreas;
    private double rating;
    private int    reviewCount;
    private Integer stock;
    private List<String> tags;

    @JsonProperty("isFeatured")
    private boolean isFeatured;

    @JsonProperty("isNew")
    private boolean isNew;

    @JsonProperty("isBestseller")
    private boolean isBestseller;

    private String createdAt;
}
