package com.stitchify.module.admin.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.admin.dto.AdminOverviewDto;
import com.stitchify.module.admin.service.AdminDashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
@Tag(name = "Admin Dashboard", description = "Super Admin overview metrics and management endpoints")
public class AdminDashboardController {

    private final AdminDashboardService adminDashboardService;

    @GetMapping("/overview")
    @Operation(summary = "Get admin dashboard overview metrics (revenue, orders, products, users)")
    public ResponseEntity<ApiResponse<AdminOverviewDto>> getOverview() {
        AdminOverviewDto overview = adminDashboardService.getOverview();
        return ResponseEntity.ok(ApiResponse.success(overview));
    }
}
