package com.stitchify.module.product.service;

import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.common.util.SlugUtils;
import com.stitchify.module.product.domain.*;
import com.stitchify.module.product.dto.CreateProductRequest;
import com.stitchify.module.product.dto.DesignAreaDto;
import com.stitchify.module.product.dto.ProductDto;
import com.stitchify.module.product.mapper.ProductMapper;
import com.stitchify.module.product.repository.CategoryRepository;
import com.stitchify.module.product.repository.DesignAreaRepository;
import com.stitchify.module.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository    productRepository;
    private final CategoryRepository   categoryRepository;
    private final DesignAreaRepository designAreaRepository;
    private final ProductMapper         productMapper;

    @Transactional(readOnly = true)
    @Cacheable(value = "products", key = "#category + '-' + #search")
    public List<ProductDto> getProducts(String category, String search) {
        log.debug("Fetching products from DB for category={}, search={}", category, search);
        List<ProductEntity> products = productRepository.filterProducts(
                (category == null || category.equalsIgnoreCase("all")) ? null : category,
                (search == null || search.isBlank()) ? null : search
        );
        return products.stream().map(productMapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "product-detail", key = "#slug")
    public ProductDto getProductBySlug(String slug) {
        ProductEntity entity = productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "slug", slug));
        return productMapper.toDto(entity);
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "design-areas")
    public List<DesignAreaDto> getAllDesignAreas() {
        return designAreaRepository.findAll().stream()
                .map(productMapper::toDesignAreaDto)
                .toList();
    }

    @Transactional
    @CacheEvict(value = {"products", "product-detail"}, allEntries = true)
    public ProductDto createProduct(CreateProductRequest req) {
        String slug = (req.getSlug() != null && !req.getSlug().isBlank())
                ? req.getSlug()
                : SlugUtils.toSlug(req.getName());

        CategoryEntity category = categoryRepository.findBySlug(req.getCategory().toLowerCase())
                .orElseGet(() -> categoryRepository.findAll().stream().findFirst().orElseThrow());

        ProductEntity entity = ProductEntity.builder()
                .name(req.getName())
                .slug(slug)
                .tagline(req.getTagline() != null ? req.getTagline() : req.getCategory().toUpperCase() + " • Premium Blank")
                .description(req.getDescription())
                .category(category)
                .price(req.getPrice())
                .compareAtPrice(req.getCompareAtPrice())
                .currency(req.getCurrency() != null ? req.getCurrency() : "PKR")
                .material(req.getMaterial() != null ? req.getMaterial() : "100% Ring-Spun Cotton")
                .brand(req.getBrand() != null ? req.getBrand() : "Stitchify Canvas")
                .modelPath(req.getModelPath())
                .stock(req.getStock() != null ? req.getStock() : 100)
                .status("active")
                .isFeatured(req.getIsFeatured() != null ? req.getIsFeatured() : true)
                .isNew(req.getIsNew() != null ? req.getIsNew() : true)
                .isBestseller(req.getIsBestseller() != null ? req.getIsBestseller() : false)
                .tags(req.getTags() != null ? req.getTags() : List.of("streetwear", req.getCategory()))
                .build();

        // Attach images
        if (req.getImages() != null) {
            int order = 0;
            for (String imgUrl : req.getImages()) {
                entity.getImages().add(ProductImageEntity.builder()
                        .product(entity)
                        .imageUrl(imgUrl)
                        .displayOrder(order++)
                        .build());
            }
        }

        // Attach colors
        if (req.getColors() != null) {
            for (var c : req.getColors()) {
                entity.getColors().add(ProductColorEntity.builder()
                        .product(entity)
                        .name(c.getName())
                        .hex(c.getHex())
                        .stock(c.getStock() != null ? c.getStock() : 100)
                        .build());
            }
        }

        // Attach sizes
        if (req.getSizes() != null) {
            int idx = 0;
            for (String sz : req.getSizes()) {
                entity.getSizes().add(ProductSizeEntity.builder()
                        .product(entity)
                        .sizeValue(sz)
                        .sortOrder(idx++)
                        .build());
            }
        }

        // Attach design areas
        if (req.getDesignAreas() != null) {
            for (String daId : req.getDesignAreas()) {
                designAreaRepository.findById(daId).ifPresent(da -> entity.getDesignAreas().add(da));
            }
        } else {
            // Default design areas
            designAreaRepository.findById("front").ifPresent(da -> entity.getDesignAreas().add(da));
            designAreaRepository.findById("back").ifPresent(da -> entity.getDesignAreas().add(da));
        }

        ProductEntity saved = productRepository.save(entity);
        log.info("Created new product: {} (slug={})", saved.getName(), saved.getSlug());
        return productMapper.toDto(saved);
    }

    @Transactional
    @CacheEvict(value = {"products", "product-detail"}, allEntries = true)
    public void deleteProduct(UUID id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product", "id", id);
        }
        productRepository.deleteById(id);
        log.info("Deleted product id={}", id);
    }

    @Transactional
    @CacheEvict(value = {"products", "product-detail"}, allEntries = true)
    public void clearAllProducts() {
        productRepository.deleteAll();
        log.info("Cleared all products from DB");
    }
}
