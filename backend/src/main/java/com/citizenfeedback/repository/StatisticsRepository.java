package com.citizenfeedback.repository;

import com.citizenfeedback.entity.Statistics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StatisticsRepository extends JpaRepository<Statistics, Long> {

    @Query("SELECT s FROM Statistics s ORDER BY s.lastUpdated DESC LIMIT 1")
    Optional<Statistics> findLatestStatistics();
    
    @Query("SELECT COUNT(f) FROM Feedback f")
    Long countTotalFeedbacks();
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.status = 'RESOLVED'")
    Long countResolvedFeedbacks();
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.status = 'PENDING'")
    Long countPendingFeedbacks();
    
    @Query("SELECT COUNT(u) FROM User u WHERE u.isActive = true")
    Long countActiveUsers();
    
    @Query("SELECT AVG(TIMESTAMPDIFF(HOUR, f.createdAt, f.resolutionDate)) FROM Feedback f WHERE f.resolutionDate IS NOT NULL")
    Double getAverageResponseTime();
}
