package com.stitchify.module.admin.dto;

import com.stitchify.module.order.dto.OrderDto;
import com.stitchify.module.user.dto.UserDto;
import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminOverviewDto {

    private BigDecimal totalRevenue;
    private long       totalOrders;
    private long       totalProducts;
    private long       totalUsers;
    private long       pendingOrders;
    private long       processingOrders;
    private long       shippedOrders;
    private long       deliveredOrders;
    private List<OrderDto> recentOrders;
    private List<UserDto>  recentUsers;
}
