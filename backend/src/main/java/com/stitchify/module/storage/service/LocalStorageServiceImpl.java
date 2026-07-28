package com.stitchify.module.storage.service;

import com.stitchify.common.exception.BadRequestException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Set;
import java.util.UUID;

/**
 * Local filesystem storage implementation.
 * Files are served via Spring's static resource handler at /uploads/** path.
 * Used in development; replace with S3/R2 in production.
 */
@Slf4j
@Service
@ConditionalOnProperty(name = "app.storage.type", havingValue = "local", matchIfMissing = true)
public class LocalStorageServiceImpl implements StorageService {

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/png", "image/jpeg", "image/jpg", "image/svg+xml",
            "image/webp", "image/gif"
    );

    private static final long MAX_FILE_SIZE = 20 * 1024 * 1024L; // 20 MB

    @Value("${app.storage.local.upload-dir:uploads}")
    private String uploadDir;

    @Value("${server.port:8080}")
    private int serverPort;

    private Path rootLocation;

    @PostConstruct
    public void init() {
        this.rootLocation = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(rootLocation);
            log.info("LocalStorageService initialized. Upload dir: {}", rootLocation);
        } catch (IOException ex) {
            throw new RuntimeException("Could not initialize upload directory: " + rootLocation, ex);
        }
    }

    @Override
    public String store(MultipartFile file, String folder) {
        validateFile(file);

        String extension = getExtension(file.getOriginalFilename());
        String fileName  = UUID.randomUUID() + extension;

        try {
            Path destination = rootLocation
                    .resolve(folder)
                    .normalize();
            Files.createDirectories(destination);

            Path target = destination.resolve(fileName);
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            String relativePath = "/uploads/" + folder + "/" + fileName;
            log.debug("File stored: {}", relativePath);
            return relativePath;

        } catch (IOException ex) {
            throw new RuntimeException("Failed to store file " + fileName, ex);
        }
    }

    @Override
    public void delete(String fileUrl) {
        if (fileUrl == null || !fileUrl.startsWith("/uploads/")) return;
        try {
            Path filePath = rootLocation.resolve(fileUrl.replace("/uploads/", "")).normalize();
            Files.deleteIfExists(filePath);
            log.debug("File deleted: {}", fileUrl);
        } catch (IOException ex) {
            log.warn("Failed to delete file {}: {}", fileUrl, ex.getMessage());
        }
    }

    @Override
    public boolean exists(String fileUrl) {
        if (fileUrl == null || !fileUrl.startsWith("/uploads/")) return false;
        Path filePath = rootLocation.resolve(fileUrl.replace("/uploads/", "")).normalize();
        return Files.exists(filePath);
    }

    // ── Helpers ───────────────────────────────────────────────────

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("File must not be empty.");
        }
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new BadRequestException("File size exceeds the 20MB limit.");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType.toLowerCase())) {
            throw new BadRequestException("Unsupported file type: " + contentType +
                    ". Allowed: PNG, JPG, SVG, WebP.");
        }
    }

    private String getExtension(String filename) {
        if (filename == null || !filename.contains(".")) return ".png";
        return filename.substring(filename.lastIndexOf(".")).toLowerCase();
    }
}
