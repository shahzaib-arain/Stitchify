package com.stitchify.module.product.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateProductRequest {

    @NotBlank(message = "Product name is required")
    private String name;

    private String slug;
    private String tagline;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Category slug is required")
    private String category;

    @NotNull(message = "Price is required")
    @Min(value = 0, message = "Price cannot be negative")
    private BigDecimal price;

    private BigDecimal compareAtPrice;
    private String currency;
    private String material;
    private String brand;
    private String modelPath;
    private List<String> images;
    private List<ProductColorDto> colors;
    private List<String> sizes;
    private List<String> designAreas;
    private List<String> tags;
    private Integer stock;
    private Boolean isFeatured;
    private Boolean isNew;
    private Boolean isBestseller;
}
