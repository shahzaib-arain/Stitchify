package com.stitchify.module.order.mapper;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.stitchify.module.order.domain.OrderEntity;
import com.stitchify.module.order.domain.OrderItemEntity;
import com.stitchify.module.order.dto.OrderDto;
import com.stitchify.module.order.dto.OrderItemDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class OrderMapper {

    private final ObjectMapper objectMapper;

    public OrderDto toDto(OrderEntity entity) {
        if (entity == null) return null;

        List<OrderItemDto> items = entity.getItems() != null
                ? entity.getItems().stream().map(this::toItemDto).toList()
                : List.of();

        OrderDto.ShippingAddressDto addressDto = OrderDto.ShippingAddressDto.builder()
                .name(entity.getShippingName())
                .phone(entity.getShippingPhone())
                .street(entity.getShippingStreet())
                .city(entity.getShippingCity())
                .postalCode(entity.getShippingPostalCode())
                .country(entity.getShippingCountry())
                .build();

        return OrderDto.builder()
                .id(entity.getId())
                .orderNumber(entity.getOrderNumber())
                .userId(entity.getUser() != null ? entity.getUser().getId() : null)
                .status(entity.getStatus())
                .items(items)
                .subtotal(entity.getSubtotal())
                .shippingCost(entity.getShippingCost())
                .discount(entity.getDiscount())
                .total(entity.getTotal())
                .couponCode(entity.getCouponCode())
                .shippingAddress(addressDto)
                .paymentMethod(entity.getPaymentMethod())
                .notes(entity.getNotes())
                .adminRemarks(entity.getAdminRemarks())
                .estimatedDelivery(entity.getEstimatedDelivery() != null ? entity.getEstimatedDelivery().toString() : null)
                .createdAt(entity.getCreatedAt() != null ? entity.getCreatedAt().toString() : null)
                .updatedAt(entity.getUpdatedAt() != null ? entity.getUpdatedAt().toString() : null)
                .build();
    }

    public OrderItemDto toItemDto(OrderItemEntity entity) {
        if (entity == null) return null;

        Object customizationObj = null;
        if (entity.getCustomizationJson() != null && !entity.getCustomizationJson().isBlank()) {
            try {
                customizationObj = objectMapper.readValue(entity.getCustomizationJson(), Object.class);
            } catch (JsonProcessingException e) {
                log.warn("Failed to parse customization JSON for order item id={}: {}", entity.getId(), e.getMessage());
            }
        }

        return OrderItemDto.builder()
                .id(entity.getId())
                .productId(entity.getProduct() != null ? entity.getProduct().getId() : null)
                .productName(entity.getProductName())
                .productSlug(entity.getProductSlug())
                .size(entity.getSize())
                .color(entity.getColorName())
                .colorHex(entity.getColorHex())
                .quantity(entity.getQuantity())
                .unitPrice(entity.getUnitPrice())
                .customization(customizationObj)
                .build();
    }
}
