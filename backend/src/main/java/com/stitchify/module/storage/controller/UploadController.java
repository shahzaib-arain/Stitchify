package com.stitchify.module.storage.controller;

import com.stitchify.common.dto.ApiResponse;
import com.stitchify.module.storage.domain.UploadedDesignEntity;
import com.stitchify.module.storage.repository.UploadedDesignRepository;
import com.stitchify.module.storage.service.StorageService;
import com.stitchify.module.user.repository.UserRepository;
import com.stitchify.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/uploads")
@RequiredArgsConstructor
@Tag(name = "File Upload", description = "Customizer image & design file upload endpoint")
public class UploadController {

    private final StorageService           storageService;
    private final UploadedDesignRepository uploadedDesignRepository;
    private final UserRepository           userRepository;

    @PostMapping("/designs")
    @Operation(summary = "Upload a PNG/SVG/JPG design for use in the 3D customizer")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadDesign(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal UserPrincipal principal) {

        String url = storageService.store(file, "designs");

        // Persist upload record for user if authenticated
        if (principal != null) {
            userRepository.findById(principal.getId()).ifPresent(user -> {
                UploadedDesignEntity entity = UploadedDesignEntity.builder()
                        .user(user)
                        .fileName(file.getOriginalFilename())
                        .filePath(url)
                        .contentType(file.getContentType())
                        .fileSize(file.getSize())
                        .build();
                uploadedDesignRepository.save(entity);
            });
        }

        return ResponseEntity.ok(ApiResponse.success("File uploaded successfully",
                Map.of("url", url)));
    }

    @PostMapping("/stickers")
    @Operation(summary = "Admin: Upload a new sticker/graphic for the design library")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadStickerImage(
            @RequestParam("file") MultipartFile file) {
        String url = storageService.store(file, "stickers");
        return ResponseEntity.ok(ApiResponse.success("Sticker image uploaded",
                Map.of("url", url)));
    }

    @PostMapping("/products")
    @Operation(summary = "Admin: Upload a new apparel/t-shirt product image")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadProductImage(
            @RequestParam("file") MultipartFile file) {
        String url = storageService.store(file, "products");
        return ResponseEntity.ok(ApiResponse.success("Product image uploaded",
                Map.of("url", url)));
    }
}
