package com.citizenfeedback.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "statistics")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class Statistics {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "total_feedback_count")
    private Long totalFeedbackCount = 0L;

    @Column(name = "resolved_feedback_count")
    private Long resolvedFeedbackCount = 0L;

    @Column(name = "pending_feedback_count")
    private Long pendingFeedbackCount = 0L;

    @Column(name = "total_users_count")
    private Long totalUsersCount = 0L;

    @Column(name = "active_users_count")
    private Long activeUsersCount = 0L;

    @Column(name = "average_response_time_hours")
    private Double averageResponseTimeHours = 0.0;

    @Column(name = "satisfaction_rating")
    private Double satisfactionRating = 0.0;

    @Column(name = "last_updated")
    private LocalDateTime lastUpdated;

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        lastUpdated = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        lastUpdated = LocalDateTime.now();
    }
}
