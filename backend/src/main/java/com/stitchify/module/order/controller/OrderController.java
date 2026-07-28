package com.stitchify.module.order.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.order.dto.CreateOrderRequest;
import com.stitchify.module.order.dto.OrderDto;
import com.stitchify.module.order.service.OrderService;
import com.stitchify.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
@Tag(name = "Orders", description = "Checkout and order processing endpoints")
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @Operation(summary = "Place a custom clothing order (COD support for authenticated or guest users)")
    public ResponseEntity<ApiResponse<OrderDto>> createOrder(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateOrderRequest request) {
        UUID userId = principal != null ? principal.getId() : null;
        OrderDto created = orderService.createOrder(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Order placed successfully", created));
    }

    @GetMapping("/{orderNumber}")
    @Operation(summary = "Get order details by order number (e.g., STF-123456)")
    public ResponseEntity<ApiResponse<OrderDto>> getOrderByNumber(@PathVariable String orderNumber) {
        OrderDto order = orderService.getOrderByNumber(orderNumber);
        return ResponseEntity.ok(ApiResponse.success(order));
    }

    @GetMapping("/my-orders")
    @Operation(summary = "Get authenticated user's order history")
    public ResponseEntity<ApiResponse<List<OrderDto>>> getMyOrders(@AuthenticationPrincipal UserPrincipal principal) {
        List<OrderDto> orders = orderService.getUserOrders(principal.getId());
        return ResponseEntity.ok(ApiResponse.success(orders));
    }

    @GetMapping
    @Operation(summary = "Admin: List all customer orders with optional status filter")
    public ResponseEntity<ApiResponse<List<OrderDto>>> getAllOrders(@RequestParam(required = false) String status) {
        List<OrderDto> orders = orderService.getAllOrders(status);
        return ResponseEntity.ok(ApiResponse.success(orders));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Admin: Update order status and add admin remarks")
    public ResponseEntity<ApiResponse<OrderDto>> updateStatus(
            @PathVariable UUID id,
            @RequestBody Map<String, String> body) {
        String status  = body.get("status");
        String remarks = body.get("remarks");
        OrderDto updated = orderService.updateOrderStatus(id, status, remarks);
        return ResponseEntity.ok(ApiResponse.success("Order status updated", updated));
    }
}
