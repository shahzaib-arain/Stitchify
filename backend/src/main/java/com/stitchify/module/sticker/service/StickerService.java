package com.stitchify.module.sticker.service;

import com.stitchify.common.exception.ResourceNotFoundException;
import com.stitchify.module.sticker.domain.StickerEntity;
import com.stitchify.module.sticker.dto.CreateStickerRequest;
import com.stitchify.module.sticker.dto.StickerDto;
import com.stitchify.module.sticker.repository.StickerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class StickerService {

    private final StickerRepository stickerRepository;

    @Transactional(readOnly = true)
    @Cacheable(value = "stickers", key = "#category + '-' + #search")
    public List<StickerDto> getStickers(String category, String search) {
        String cat = (category == null || category.isBlank()) ? "all" : category;
        String srch = (search == null || search.isBlank()) ? null : search;
        return stickerRepository.filterStickers(cat, srch)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    @CacheEvict(value = "stickers", allEntries = true)
    public StickerDto createSticker(CreateStickerRequest req) {
        StickerEntity entity = StickerEntity.builder()
                .name(req.getName())
                .category(req.getCategory().toLowerCase())
                .imageUrl(req.getImageUrl())
                .previewUrl(req.getPreviewUrl() != null ? req.getPreviewUrl() : req.getImageUrl())
                .tags(req.getTags() != null ? req.getTags() : List.of(req.getCategory()))
                .isPremium(req.getIsPremium() != null && req.getIsPremium())
                .status("active")
                .build();

        StickerEntity saved = stickerRepository.save(entity);
        log.info("Created sticker: {}", saved.getName());
        return toDto(saved);
    }

    @Transactional
    @CacheEvict(value = "stickers", allEntries = true)
    public void deleteSticker(UUID id) {
        if (!stickerRepository.existsById(id)) {
            throw new ResourceNotFoundException("Sticker", "id", id);
        }
        stickerRepository.deleteById(id);
        log.info("Deleted sticker id={}", id);
    }

    @Transactional
    @CacheEvict(value = "stickers", allEntries = true)
    public void clearAllStickers() {
        stickerRepository.deleteAll();
    }

    private StickerDto toDto(StickerEntity entity) {
        return StickerDto.builder()
                .id(entity.getId())
                .name(entity.getName())
                .category(entity.getCategory())
                .imageUrl(entity.getImageUrl())
                .previewUrl(entity.getPreviewUrl())
                .tags(entity.getTags())
                .isPremium(entity.isPremium())
                .usageCount(entity.getUsageCount())
                .createdAt(entity.getCreatedAt() != null ? entity.getCreatedAt().toString() : null)
                .build();
    }
}
