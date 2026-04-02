package com.medsphere.common.audit;

import java.time.LocalDateTime;

public abstract class AuditableEntity {
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String createdBy;
    private String updatedBy;
}
