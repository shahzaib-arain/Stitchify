package com.stitchify.module.product.mapper;

import com.stitchify.module.product.domain.*;
import com.stitchify.module.product.dto.DesignAreaDto;
import com.stitchify.module.product.dto.ProductColorDto;
import com.stitchify.module.product.dto.ProductDto;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class ProductMapper {

    public ProductDto toDto(ProductEntity entity) {
        if (entity == null) return null;

        List<String> imageUrls = entity.getImages() != null
                ? entity.getImages().stream()
                        .sorted(java.util.Comparator.comparingInt(ProductImageEntity::getDisplayOrder))
                        .map(ProductImageEntity::getImageUrl).toList()
                : List.of();

        List<ProductColorDto> colors = entity.getColors() != null
                ? entity.getColors().stream()
                        .map(c -> ProductColorDto.builder()
                                .name(c.getName())
                                .hex(c.getHex())
                                .stock(c.getStock())
                                .build())
                        .toList()
                : List.of();

        List<String> sizes = entity.getSizes() != null
                ? entity.getSizes().stream().map(ProductSizeEntity::getSizeValue).toList()
                : List.of();

        List<DesignAreaDto> designAreas = entity.getDesignAreas() != null
                ? entity.getDesignAreas().stream().map(this::toDesignAreaDto).toList()
                : List.of();

        return ProductDto.builder()
                .id(entity.getId())
                .slug(entity.getSlug())
                .name(entity.getName())
                .tagline(entity.getTagline())
                .description(entity.getDescription())
                .category(entity.getCategory() != null ? entity.getCategory().getSlug() : "shirts")
                .price(entity.getPrice())
                .compareAtPrice(entity.getCompareAtPrice())
                .currency(entity.getCurrency() != null ? entity.getCurrency() : "PKR")
                .sizes(sizes)
                .colors(colors)
                .images(imageUrls)
                .modelPath(entity.getModelPath())
                .designAreas(designAreas)
                .rating(entity.getRating() != null ? entity.getRating().doubleValue() : 0.0)
                .reviewCount(entity.getReviewCount())
                .stock(entity.getStock())
                .tags(entity.getTags() != null ? entity.getTags() : List.of())
                .isFeatured(entity.isFeatured())
                .isNew(entity.isNew())
                .isBestseller(entity.isBestseller())
                .createdAt(entity.getCreatedAt() != null ? entity.getCreatedAt().toString() : null)
                .build();
    }

    public DesignAreaDto toDesignAreaDto(DesignAreaEntity entity) {
        if (entity == null) return null;
        DesignAreaDto.Position pos = null;
        if (entity.getPosX() != null && entity.getPosY() != null) {
            pos = new DesignAreaDto.Position(entity.getPosX().doubleValue(), entity.getPosY().doubleValue());
        }

        return DesignAreaDto.builder()
                .id(entity.getId())
                .label(entity.getLabel())
                .width(entity.getWidth() != null ? entity.getWidth().doubleValue() : null)
                .height(entity.getHeight() != null ? entity.getHeight().doubleValue() : null)
                .position(pos)
                .build();
    }
}
