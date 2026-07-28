package com.stitchify.module.product.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.product.dto.CreateProductRequest;
import com.stitchify.module.product.dto.DesignAreaDto;
import com.stitchify.module.product.dto.ProductDto;
import com.stitchify.module.product.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Products", description = "Public & Admin product catalog management endpoints")
public class ProductController {

    private final ProductService productService;

    @GetMapping("/products")
    @Operation(summary = "Get filtered product catalog")
    public ResponseEntity<ApiResponse<List<ProductDto>>> getProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        List<ProductDto> products = productService.getProducts(category, search);
        return ResponseEntity.ok(ApiResponse.success(products));
    }

    @GetMapping("/products/{slug}")
    @Operation(summary = "Get single product detail by slug")
    public ResponseEntity<ApiResponse<ProductDto>> getProductBySlug(@PathVariable String slug) {
        ProductDto product = productService.getProductBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(product));
    }

    @GetMapping("/design-areas")
    @Operation(summary = "List all supported printable design areas")
    public ResponseEntity<ApiResponse<List<DesignAreaDto>>> getDesignAreas() {
        List<DesignAreaDto> designAreas = productService.getAllDesignAreas();
        return ResponseEntity.ok(ApiResponse.success(designAreas));
    }

    @PostMapping("/products")
    @Operation(summary = "Admin: Create a new blank apparel product")
    public ResponseEntity<ApiResponse<ProductDto>> createProduct(@Valid @RequestBody CreateProductRequest request) {
        ProductDto created = productService.createProduct(request);
        return ResponseEntity.ok(ApiResponse.success("Product created successfully", created));
    }

    @DeleteMapping("/products/{id}")
    @Operation(summary = "Admin: Delete a product by UUID")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(@PathVariable UUID id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(ApiResponse.success("Product deleted successfully"));
    }

    @DeleteMapping("/products")
    @Operation(summary = "Admin: Clear all products from catalog")
    public ResponseEntity<ApiResponse<Void>> clearAllProducts() {
        productService.clearAllProducts();
        return ResponseEntity.ok(ApiResponse.success("All products cleared successfully"));
    }
}
