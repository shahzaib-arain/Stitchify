package com.stitchify.module.sticker.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.sticker.dto.CreateStickerRequest;
import com.stitchify.module.sticker.dto.StickerDto;
import com.stitchify.module.sticker.service.StickerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/stickers")
@RequiredArgsConstructor
@Tag(name = "Stickers", description = "Design graphics library used in the 3D customizer studio")
public class StickerController {

    private final StickerService stickerService;

    @GetMapping
    @Operation(summary = "Get filtered sticker / design library for the customizer")
    public ResponseEntity<ApiResponse<List<StickerDto>>> getStickers(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(ApiResponse.success(stickerService.getStickers(category, search)));
    }

    @PostMapping
    @Operation(summary = "Admin: Upload a new studio design graphic / sticker")
    public ResponseEntity<ApiResponse<StickerDto>> createSticker(@Valid @RequestBody CreateStickerRequest req) {
        return ResponseEntity.ok(ApiResponse.success("Sticker created", stickerService.createSticker(req)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Admin: Delete a sticker by ID")
    public ResponseEntity<ApiResponse<Void>> deleteSticker(@PathVariable UUID id) {
        stickerService.deleteSticker(id);
        return ResponseEntity.ok(ApiResponse.success("Sticker deleted"));
    }

    @DeleteMapping
    @Operation(summary = "Admin: Clear all stickers from the catalog")
    public ResponseEntity<ApiResponse<Void>> clearStickers() {
        stickerService.clearAllStickers();
        return ResponseEntity.ok(ApiResponse.success("All stickers cleared"));
    }
}
