package com.stitchify.module.cart.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.module.cart.domain.CartItemEntity;
import com.stitchify.module.cart.dto.AddToCartRequest;
import com.stitchify.module.cart.dto.CartItemDto;
import com.stitchify.module.cart.repository.CartItemRepository;
import com.stitchify.module.product.domain.ProductEntity;
import com.stitchify.module.product.repository.ProductRepository;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository  productRepository;
    private final UserRepository     userRepository;
    private final ObjectMapper       objectMapper;

    @Transactional(readOnly = true)
    public List<CartItemDto> getCart(UUID userId, String sessionId) {
        List<CartItemEntity> items;
        if (userId != null) {
            items = cartItemRepository.findByUserId(userId);
        } else if (sessionId != null && !sessionId.isBlank()) {
            items = cartItemRepository.findBySessionId(sessionId);
        } else {
            return List.of();
        }

        return items.stream().map(this::toDto).toList();
    }

    @Transactional
    public CartItemDto addToCart(UUID userId, AddToCartRequest req) {
        ProductEntity product = productRepository.findById(req.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", req.getProductId()));

        UserEntity user = userId != null ? userRepository.findById(userId).orElse(null) : null;

        String customizationJson = null;
        if (req.getCustomization() != null) {
            try {
                customizationJson = objectMapper.writeValueAsString(req.getCustomization());
            } catch (JsonProcessingException e) {
                log.warn("Failed to serialize customization JSON for cart item: {}", e.getMessage());
            }
        }

        BigDecimal unitPrice = req.getUnitPrice() != null ? req.getUnitPrice() : product.getPrice();

        CartItemEntity item = CartItemEntity.builder()
                .user(user)
                .sessionId(req.getSessionId())
                .product(product)
                .size(req.getSize())
                .colorName(req.getColor())
                .colorHex(req.getColorHex() != null ? req.getColorHex() : "#000000")
                .quantity(req.getQuantity())
                .unitPrice(unitPrice)
                .customizationJson(customizationJson)
                .build();

        CartItemEntity saved = cartItemRepository.save(item);
        return toDto(saved);
    }

    @Transactional
    public void removeItem(UUID itemId) {
        if (!cartItemRepository.existsById(itemId)) {
            throw new ResourceNotFoundException("CartItem", "id", itemId);
        }
        cartItemRepository.deleteById(itemId);
    }

    @Transactional
    public void clearCart(UUID userId, String sessionId) {
        if (userId != null) {
            cartItemRepository.deleteByUserId(userId);
        } else if (sessionId != null && !sessionId.isBlank()) {
            cartItemRepository.deleteBySessionId(sessionId);
        }
    }

    private CartItemDto toDto(CartItemEntity entity) {
        Object customizationObj = null;
        if (entity.getCustomizationJson() != null && !entity.getCustomizationJson().isBlank()) {
            try {
                customizationObj = objectMapper.readValue(entity.getCustomizationJson(), Object.class);
            } catch (JsonProcessingException e) {
                log.warn("Failed to parse customization JSON for cart item id={}", entity.getId());
            }
        }

        return CartItemDto.builder()
                .id(entity.getId())
                .productId(entity.getProduct().getId())
                .productName(entity.getProduct().getName())
                .productSlug(entity.getProduct().getSlug())
                .size(entity.getSize())
                .color(entity.getColorName())
                .colorHex(entity.getColorHex())
                .quantity(entity.getQuantity())
                .unitPrice(entity.getUnitPrice())
                .customization(customizationObj)
                .build();
    }
}
