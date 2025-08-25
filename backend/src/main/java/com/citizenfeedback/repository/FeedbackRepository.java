package com.citizenfeedback.repository;

import com.citizenfeedback.entity.Feedback;
import com.citizenfeedback.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findByUserOrderByCreatedAtDesc(com.citizenfeedback.entity.User user);
    
    List<Feedback> findByStatus(Feedback.FeedbackStatus status);
    
    List<Feedback> findByCategory(Category category);
    
    List<Feedback> findByCategoryAndStatus(Category category, Feedback.FeedbackStatus status);
    
    @Query("SELECT f FROM Feedback f ORDER BY f.createdAt DESC")
    List<Feedback> findTop10ByOrderByCreatedAtDesc();
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.status = ?1")
    Long countByStatus(Feedback.FeedbackStatus status);
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.category = ?1")
    Long countByCategory(Category category);
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.category = ?1 AND f.status = ?2")
    Long countByCategoryAndStatus(Category category, Feedback.FeedbackStatus status);
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.createdAt BETWEEN ?1 AND ?2")
    Long countByCreatedAtBetween(LocalDateTime start, LocalDateTime end);
}
