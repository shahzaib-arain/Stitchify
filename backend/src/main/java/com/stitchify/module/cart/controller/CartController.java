package com.stitchify.module.cart.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.cart.dto.AddToCartRequest;
import com.stitchify.module.cart.dto.CartItemDto;
import com.stitchify.module.cart.service.CartService;
import com.stitchify.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/cart")
@RequiredArgsConstructor
@Tag(name = "Cart", description = "Server-side shopping cart management endpoints for authenticated & guest users")
public class CartController {

    private final CartService cartService;

    @GetMapping
    @Operation(summary = "Get cart items for current user or guest session")
    public ResponseEntity<ApiResponse<List<CartItemDto>>> getCart(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(required = false) String sessionId) {
        UUID userId = principal != null ? principal.getId() : null;
        List<CartItemDto> items = cartService.getCart(userId, sessionId);
        return ResponseEntity.ok(ApiResponse.success(items));
    }

    @PostMapping
    @Operation(summary = "Add customized or blank product item to cart")
    public ResponseEntity<ApiResponse<CartItemDto>> addToCart(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody AddToCartRequest request) {
        UUID userId = principal != null ? principal.getId() : null;
        CartItemDto item = cartService.addToCart(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Item added to cart", item));
    }

    @DeleteMapping("/items/{itemId}")
    @Operation(summary = "Remove a specific item from cart")
    public ResponseEntity<ApiResponse<Void>> removeItem(@PathVariable UUID itemId) {
        cartService.removeItem(itemId);
        return ResponseEntity.ok(ApiResponse.success("Item removed from cart"));
    }

    @DeleteMapping
    @Operation(summary = "Clear all items from cart")
    public ResponseEntity<ApiResponse<Void>> clearCart(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(required = false) String sessionId) {
        UUID userId = principal != null ? principal.getId() : null;
        cartService.clearCart(userId, sessionId);
        return ResponseEntity.ok(ApiResponse.success("Cart cleared"));
    }
}
