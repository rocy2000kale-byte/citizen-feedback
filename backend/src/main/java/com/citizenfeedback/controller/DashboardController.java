package com.citizenfeedback.controller;

import com.citizenfeedback.dto.DashboardStatsResponse;
import com.citizenfeedback.service.DashboardService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats() {
        log.info("Fetching dashboard statistics");
        try {
            DashboardStatsResponse stats = dashboardService.getDashboardStats();
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            log.error("Error fetching dashboard stats", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/stats/update")
    public ResponseEntity<String> updateStatistics() {
        log.info("Updating system statistics");
        try {
            dashboardService.updateStatistics();
            return ResponseEntity.ok("Statistics updated successfully");
        } catch (Exception e) {
            log.error("Error updating statistics", e);
            return ResponseEntity.internalServerError().body("Failed to update statistics");
        }
    }
}


