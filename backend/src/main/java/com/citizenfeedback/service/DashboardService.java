package com.citizenfeedback.service;

import com.citizenfeedback.dto.DashboardStatsResponse;
import com.citizenfeedback.entity.Category;
import com.citizenfeedback.entity.Feedback;
import com.citizenfeedback.entity.User;
import com.citizenfeedback.repository.CategoryRepository;
import com.citizenfeedback.repository.FeedbackRepository;
import com.citizenfeedback.repository.StatisticsRepository;
import com.citizenfeedback.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class DashboardService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final StatisticsRepository statisticsRepository;

    public DashboardStatsResponse getDashboardStats() {
        log.info("Fetching dashboard statistics");
        
        DashboardStatsResponse response = new DashboardStatsResponse();
        
        // Basic statistics
        response.setTotalReports(feedbackRepository.count());
        response.setResolvedIssues(feedbackRepository.countByStatus(Feedback.FeedbackStatus.RESOLVED));
        response.setActiveUsers(userRepository.countByIsActiveTrue());
        
        // Calculate average response time
        Double avgResponseTime = calculateAverageResponseTime();
        response.setAvgResponseTime(avgResponseTime != null ? avgResponseTime : 0.0);
        
        // Category statistics
        response.setCategoryStats(getCategoryStats());
        
        // Recent activities
        response.setRecentActivities(getRecentActivities());
        
        // Monthly trends
        response.setMonthlyTrends(getMonthlyTrends());
        
        return response;
    }

    private List<DashboardStatsResponse.CategoryStats> getCategoryStats() {
        List<Category> categories = categoryRepository.findAllActiveCategories();
        
        return categories.stream().map(category -> {
            DashboardStatsResponse.CategoryStats stats = new DashboardStatsResponse.CategoryStats();
            stats.setCategory(category.getName());
            stats.setIcon(category.getIcon());
            stats.setColorCode(category.getColorCode());
            
            // Count feedbacks by category
            Long reportCount = feedbackRepository.countByCategory(category);
            stats.setReportCount(reportCount);
            
            // Count resolved feedbacks by category
            Long resolvedCount = feedbackRepository.countByCategoryAndStatus(category, Feedback.FeedbackStatus.RESOLVED);
            stats.setResolvedCount(resolvedCount);
            
            // Calculate resolution rate
            double resolutionRate = reportCount > 0 ? (double) resolvedCount / reportCount * 100 : 0.0;
            stats.setResolutionRate(Math.round(resolutionRate * 100.0) / 100.0);
            
            return stats;
        }).collect(Collectors.toList());
    }

    private List<DashboardStatsResponse.RecentActivity> getRecentActivities() {
        List<Feedback> recentFeedbacks = feedbackRepository.findTop10ByOrderByCreatedAtDesc();
        
        return recentFeedbacks.stream().map(feedback -> {
            DashboardStatsResponse.RecentActivity activity = new DashboardStatsResponse.RecentActivity();
            
            // Determine activity type based on status
            if (feedback.getStatus() == Feedback.FeedbackStatus.RESOLVED) {
                activity.setType("resolved");
            } else if (feedback.getStatus() == Feedback.FeedbackStatus.PENDING) {
                activity.setType("reported");
            } else {
                activity.setType("updated");
            }
            
            activity.setTitle(feedback.getTitle());
            activity.setCategory(feedback.getCategory().name());
            activity.setStatus(feedback.getStatus().name());
            
            // Format time
            String timeAgo = formatTimeAgo(feedback.getCreatedAt());
            activity.setTime(timeAgo);
            
            return activity;
        }).collect(Collectors.toList());
    }

    private Map<String, Long> getMonthlyTrends() {
        Map<String, Long> monthlyTrends = new LinkedHashMap<>();
        
        // Get last 6 months
        LocalDateTime now = LocalDateTime.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM yyyy");
        
        for (int i = 5; i >= 0; i--) {
            LocalDateTime monthStart = now.minusMonths(i).withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime monthEnd = monthStart.plusMonths(1).minusSeconds(1);
            
            String monthKey = monthStart.format(formatter);
            Long count = feedbackRepository.countByCreatedAtBetween(monthStart, monthEnd);
            monthlyTrends.put(monthKey, count);
        }
        
        return monthlyTrends;
    }

    private Double calculateAverageResponseTime() {
        return statisticsRepository.getAverageResponseTime();
    }

    private String formatTimeAgo(LocalDateTime dateTime) {
        LocalDateTime now = LocalDateTime.now();
        long hours = java.time.Duration.between(dateTime, now).toHours();
        
        if (hours < 1) {
            return "Just now";
        } else if (hours < 24) {
            return hours + " hour" + (hours > 1 ? "s" : "") + " ago";
        } else {
            long days = hours / 24;
            return days + " day" + (days > 1 ? "s" : "") + " ago";
        }
    }

    public void updateStatistics() {
        log.info("Updating system statistics");
        
        Statistics stats = new Statistics();
        stats.setTotalFeedbackCount(feedbackRepository.count());
        stats.setResolvedFeedbackCount(feedbackRepository.countByStatus(Feedback.FeedbackStatus.RESOLVED));
        stats.setPendingFeedbackCount(feedbackRepository.countByStatus(Feedback.FeedbackStatus.PENDING));
        stats.setTotalUsersCount(userRepository.count());
        stats.setActiveUsersCount(userRepository.countByIsActiveTrue());
        
        Double avgResponseTime = statisticsRepository.getAverageResponseTime();
        stats.setAverageResponseTimeHours(avgResponseTime != null ? avgResponseTime : 0.0);
        
        statisticsRepository.save(stats);
    }
}
