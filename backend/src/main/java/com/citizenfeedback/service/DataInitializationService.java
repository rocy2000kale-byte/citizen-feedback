package com.citizenfeedback.service;

import com.citizenfeedback.entity.Category;
import com.citizenfeedback.entity.Statistics;
import com.citizenfeedback.repository.CategoryRepository;
import com.citizenfeedback.repository.StatisticsRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class DataInitializationService implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final StatisticsRepository statisticsRepository;

    @Override
    public void run(String... args) throws Exception {
        log.info("Initializing application data...");
        initializeCategories();
        initializeStatistics();
        log.info("Application data initialization completed.");
    }

    private void initializeCategories() {
        if (categoryRepository.count() == 0) {
            log.info("Creating default categories...");
            
            List<Category> defaultCategories = Arrays.asList(
                createCategory("Healthcare", "Report experiences with clinics, hospitals, and public health services", "🏥", "#4facfe", 1),
                createCategory("Transport", "Buses, metros, roads—your feedback guides improvements", "🚌", "#ff9966", 2),
                createCategory("Water & Utilities", "Water, electricity, sanitation—help identify service gaps", "💧", "#11998e", 3),
                createCategory("Education", "Schools, colleges, and educational facilities feedback", "🎓", "#667eea", 4),
                createCategory("Public Safety", "Police, fire services, and emergency response feedback", "🚔", "#f093fb", 5),
                createCategory("Environment", "Parks, waste management, and environmental services", "🌳", "#4facfe", 6)
            );
            
            categoryRepository.saveAll(defaultCategories);
            log.info("Default categories created successfully.");
        }
    }

    private Category createCategory(String name, String description, String icon, String colorCode, int displayOrder) {
        Category category = new Category();
        category.setName(name);
        category.setDescription(description);
        category.setIcon(icon);
        category.setColorCode(colorCode);
        category.setDisplayOrder(displayOrder);
        category.setIsActive(true);
        return category;
    }

    private void initializeStatistics() {
        if (statisticsRepository.count() == 0) {
            log.info("Creating initial statistics...");
            
            Statistics stats = new Statistics();
            stats.setTotalFeedbackCount(0L);
            stats.setResolvedFeedbackCount(0L);
            stats.setPendingFeedbackCount(0L);
            stats.setTotalUsersCount(0L);
            stats.setActiveUsersCount(0L);
            stats.setAverageResponseTimeHours(0.0);
            stats.setSatisfactionRating(0.0);
            
            statisticsRepository.save(stats);
            log.info("Initial statistics created successfully.");
        }
    }
}


