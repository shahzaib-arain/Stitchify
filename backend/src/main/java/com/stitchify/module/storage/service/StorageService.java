package com.stitchify.module.storage.service;

import org.springframework.web.multipart.MultipartFile;

/**
 * Storage service abstraction.
 * Business logic never knows where files are stored.
 * Swap implementation via app.storage.type environment variable.
 *
 * Future implementations:
 * - S3StorageServiceImpl       (AWS S3)
 * - CloudflareR2StorageServiceImpl (Cloudflare R2)
 * - MinIOStorageServiceImpl    (MinIO)
 */
public interface StorageService {

    /**
     * Store a file in the configured storage provider.
     *
     * @param file   the multipart file to store
     * @param folder sub-folder within the storage bucket (e.g. "stickers", "uploads", "designs")
     * @return publicly accessible URL to retrieve the stored file
     */
    String store(MultipartFile file, String folder);

    /**
     * Delete a file by its storage URL.
     *
     * @param fileUrl the URL returned from {@link #store}
     */
    void delete(String fileUrl);

    /**
     * Check if a file exists.
     *
     * @param fileUrl the URL to check
     * @return true if the file exists
     */
    boolean exists(String fileUrl);
}
