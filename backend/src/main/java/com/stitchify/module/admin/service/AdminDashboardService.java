package com.stitchify.module.admin.service;

import com.stitchify.module.admin.dto.AdminOverviewDto;
import com.stitchify.module.order.dto.OrderDto;
import com.stitchify.module.order.mapper.OrderMapper;
import com.stitchify.module.order.repository.OrderRepository;
import com.stitchify.module.product.repository.ProductRepository;
import com.stitchify.module.user.dto.UserDto;
import com.stitchify.module.user.mapper.UserMapper;
import com.stitchify.module.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminDashboardService {

    private final OrderRepository   orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository    userRepository;
    private final OrderMapper       orderMapper;
    private final UserMapper        userMapper;

    @Transactional(readOnly = true)
    public AdminOverviewDto getOverview() {
        BigDecimal totalRevenue = orderRepository.calculateTotalRevenue();
        long totalOrders    = orderRepository.count();
        long totalProducts  = productRepository.count();
        long totalUsers     = userRepository.count();

        long pendingOrders    = orderRepository.countByStatus("pending");
        long processingOrders = orderRepository.countByStatus("processing");
        long shippedOrders    = orderRepository.countByStatus("shipped");
        long deliveredOrders  = orderRepository.countByStatus("delivered");

        List<OrderDto> recentOrders = orderRepository.findAllByOrderByCreatedAtDesc().stream()
                .limit(5)
                .map(orderMapper::toDto)
                .toList();

        List<UserDto> recentUsers = userRepository.findAll().stream()
                .limit(5)
                .map(userMapper::toUserDto)
                .toList();

        return AdminOverviewDto.builder()
                .totalRevenue(totalRevenue != null ? totalRevenue : BigDecimal.ZERO)
                .totalOrders(totalOrders)
                .totalProducts(totalProducts)
                .totalUsers(totalUsers)
                .pendingOrders(pendingOrders)
                .processingOrders(processingOrders)
                .shippedOrders(shippedOrders)
                .deliveredOrders(deliveredOrders)
                .recentOrders(recentOrders)
                .recentUsers(recentUsers)
                .build();
    }
}
