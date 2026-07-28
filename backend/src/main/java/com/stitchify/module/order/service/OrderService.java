package com.stitchify.module.order.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.stitchify.common.exception.BadRequestException;
import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.module.coupon.service.CouponService;
import com.stitchify.module.order.domain.OrderEntity;
import com.stitchify.module.order.domain.OrderItemEntity;
import com.stitchify.module.order.dto.CreateOrderRequest;
import com.stitchify.module.order.dto.OrderDto;
import com.stitchify.module.order.dto.OrderItemRequest;
import com.stitchify.module.order.mapper.OrderMapper;
import com.stitchify.module.order.repository.OrderRepository;
import com.stitchify.module.product.domain.ProductEntity;
import com.stitchify.module.product.repository.ProductRepository;
import com.stitchify.module.user.domain.UserEntity;
import com.stitchify.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository   orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository    userRepository;
    private final CouponService     couponService;
    private final OrderMapper       orderMapper;
    private final ObjectMapper      objectMapper;

    @Transactional
    public OrderDto createOrder(UUID userId, CreateOrderRequest request) {
        UserEntity user = userId != null ? userRepository.findById(userId).orElse(null) : null;

        // Calculate order financials if not supplied
        BigDecimal calculatedSubtotal = BigDecimal.ZERO;
        for (OrderItemRequest item : request.getItems()) {
            BigDecimal lineTotal = item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            calculatedSubtotal = calculatedSubtotal.add(lineTotal);
        }

        BigDecimal shippingCost = request.getShippingCost() != null
                ? request.getShippingCost()
                : (calculatedSubtotal.compareTo(BigDecimal.valueOf(5000)) >= 0 ? BigDecimal.ZERO : BigDecimal.valueOf(250));

        BigDecimal discount = request.getDiscount() != null ? request.getDiscount() : BigDecimal.ZERO;
        BigDecimal total = calculatedSubtotal.add(shippingCost).subtract(discount);

        // Generate Order Number
        String orderNumber = "STF-" + System.currentTimeMillis() % 1000000;

        OrderEntity order = OrderEntity.builder()
                .orderNumber(orderNumber)
                .user(user)
                .status("pending")
                .subtotal(calculatedSubtotal)
                .shippingCost(shippingCost)
                .discount(discount)
                .total(total)
                .couponCode(request.getCouponCode())
                .paymentMethod(request.getPaymentMethod() != null ? request.getPaymentMethod() : "cod")
                .shippingName(request.getName())
                .shippingPhone(request.getPhone())
                .shippingStreet(request.getStreet())
                .shippingCity(request.getCity())
                .shippingPostalCode(request.getPostalCode())
                .shippingCountry(request.getCountry() != null ? request.getCountry() : "Pakistan")
                .notes(request.getNotes())
                .estimatedDelivery(Instant.now().plus(4, ChronoUnit.DAYS))
                .build();

        // Convert Items
        for (OrderItemRequest reqItem : request.getItems()) {
            ProductEntity product = reqItem.getProductId() != null
                    ? productRepository.findById(reqItem.getProductId()).orElse(null)
                    : null;

            String customizationJson = null;
            if (reqItem.getCustomization() != null) {
                try {
                    customizationJson = objectMapper.writeValueAsString(reqItem.getCustomization());
                } catch (JsonProcessingException e) {
                    log.warn("Failed to serialize customization JSON for item {}: {}", reqItem.getProductName(), e.getMessage());
                }
            }

            OrderItemEntity itemEntity = OrderItemEntity.builder()
                    .order(order)
                    .product(product)
                    .productName(reqItem.getProductName())
                    .productSlug(reqItem.getProductSlug() != null ? reqItem.getProductSlug() : "custom-product")
                    .size(reqItem.getSize())
                    .colorName(reqItem.getColor())
                    .colorHex(reqItem.getColorHex() != null ? reqItem.getColorHex() : "#000000")
                    .quantity(reqItem.getQuantity())
                    .unitPrice(reqItem.getUnitPrice())
                    .customizationJson(customizationJson)
                    .build();

            order.getItems().add(itemEntity);
        }

        OrderEntity saved = orderRepository.save(order);

        // Increment coupon usage if applied
        if (request.getCouponCode() != null && !request.getCouponCode().isBlank()) {
            couponService.incrementUsage(request.getCouponCode());
        }

        log.info("Order created successfully: orderNumber={}, total={}", saved.getOrderNumber(), saved.getTotal());
        return orderMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public OrderDto getOrderByNumber(String orderNumber) {
        OrderEntity entity = orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "orderNumber", orderNumber));
        return orderMapper.toDto(entity);
    }

    @Transactional(readOnly = true)
    public List<OrderDto> getUserOrders(UUID userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(orderMapper::toDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<OrderDto> getAllOrders(String status) {
        List<OrderEntity> orders;
        if (status != null && !status.isBlank() && !"all".equalsIgnoreCase(status)) {
            orders = orderRepository.findByStatusOrderByCreatedAtDesc(status.toLowerCase());
        } else {
            orders = orderRepository.findAllByOrderByCreatedAtDesc();
        }
        return orders.stream().map(orderMapper::toDto).toList();
    }

    @Transactional
    public OrderDto updateOrderStatus(UUID orderId, String status, String remarks) {
        OrderEntity order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));

        String validStatus = status.toLowerCase();
        if (!List.of("pending", "confirmed", "processing", "shipped", "delivered", "cancelled").contains(validStatus)) {
            throw new BadRequestException("Invalid status: " + status);
        }

        order.setStatus(validStatus);
        if (remarks != null) {
            order.setAdminRemarks(remarks);
        }

        OrderEntity updated = orderRepository.save(order);
        log.info("Updated status for order {}: status={}", order.getOrderNumber(), validStatus);
        return orderMapper.toDto(updated);
    }
}
