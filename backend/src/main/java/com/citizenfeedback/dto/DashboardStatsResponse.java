package com.citizenfeedback.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsResponse {

    private Long totalReports;
    private Long resolvedIssues;
    private Long activeUsers;
    private Double avgResponseTime;
    private List<CategoryStats> categoryStats;
    private List<RecentActivity> recentActivities;
    private Map<String, Long> monthlyTrends;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CategoryStats {
        private String category;
        private String icon;
        private String colorCode;
        private Long reportCount;
        private Long resolvedCount;
        private Double resolutionRate;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RecentActivity {
        private String type; // "resolved", "reported", "updated"
        private String title;
        private String time;
        private String category;
        private String status;
    }
}
