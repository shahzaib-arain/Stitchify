package com.stitchify.module.audit.service;

import com.stitchify.module.audit.domain.AuditLogEntity;
import com.stitchify.module.audit.repository.AuditLogRepository;
import com.stitchify.module.user.domain.UserEntity;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    @Async
    public void logAction(UserEntity user, String action, String entityName, String entityId, String detailsJson, String ipAddress) {
        try {
            AuditLogEntity entity = AuditLogEntity.builder()
                    .user(user)
                    .action(action)
                    .entityName(entityName)
                    .entityId(entityId)
                    .details(detailsJson)
                    .ipAddress(ipAddress)
                    .build();
            auditLogRepository.save(entity);
            log.debug("Audit logged: action={}, entity={}:{}", action, entityName, entityId);
        } catch (Exception ex) {
            log.error("Failed to write audit log: {}", ex.getMessage());
        }
    }
}
