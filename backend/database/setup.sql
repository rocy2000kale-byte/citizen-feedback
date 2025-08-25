-- Citizen Feedback System Database Setup
-- MySQL 8.0+ compatible

-- Create database
CREATE DATABASE IF NOT EXISTS citizen_feedback 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE citizen_feedback;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('CITIZEN', 'ADMIN') NOT NULL DEFAULT 'CITIZEN',
    is_active BOOLEAN DEFAULT TRUE,
    phone_number VARCHAR(20),
    address TEXT,
    city VARCHAR(50),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(10),
    color_code VARCHAR(7),
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name),
    INDEX idx_is_active (is_active),
    INDEX idx_display_order (display_order)
);

-- Feedback table
CREATE TABLE IF NOT EXISTS feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    category_id BIGINT NOT NULL,
    priority ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT') NOT NULL DEFAULT 'MEDIUM',
    status ENUM('PENDING', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    user_id BIGINT NOT NULL,
    location VARCHAR(255),
    contact_preference VARCHAR(100),
    anonymous BOOLEAN DEFAULT FALSE,
    attachments TEXT,
    admin_notes TEXT,
    resolution_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_category_id (category_id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_created_at (created_at)
);

-- Statistics table
CREATE TABLE IF NOT EXISTS statistics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    total_feedback_count BIGINT DEFAULT 0,
    resolved_feedback_count BIGINT DEFAULT 0,
    pending_feedback_count BIGINT DEFAULT 0,
    total_users_count BIGINT DEFAULT 0,
    active_users_count BIGINT DEFAULT 0,
    average_response_time_hours DOUBLE DEFAULT 0.0,
    satisfaction_rating DOUBLE DEFAULT 0.0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default categories
INSERT IGNORE INTO categories (name, description, icon, color_code, display_order) VALUES
('Healthcare', 'Report experiences with clinics, hospitals, and public health services', '🏥', '#4facfe', 1),
('Transport', 'Buses, metros, roads—your feedback guides improvements', '🚌', '#ff9966', 2),
('Water & Utilities', 'Water, electricity, sanitation—help identify service gaps', '💧', '#11998e', 3),
('Education', 'Schools, colleges, and educational facilities feedback', '🎓', '#667eea', 4),
('Public Safety', 'Police, fire services, and emergency response feedback', '🚔', '#f093fb', 5),
('Environment', 'Parks, waste management, and environmental services', '🌳', '#4facfe', 6);

-- Insert initial statistics
INSERT IGNORE INTO statistics (total_feedback_count, resolved_feedback_count, pending_feedback_count, total_users_count, active_users_count, average_response_time_hours, satisfaction_rating) VALUES
(0, 0, 0, 0, 0, 0.0, 0.0);

-- Create admin user (password: admin123)
INSERT IGNORE INTO users (name, email, password, role, is_active) VALUES
('Admin User', 'admin@citizenvoice.gov', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa', 'ADMIN', TRUE);

-- Create indexes for better performance
CREATE INDEX idx_feedback_category_status ON feedback(category_id, status);
CREATE INDEX idx_feedback_user_status ON feedback(user_id, status);
CREATE INDEX idx_feedback_created_status ON feedback(created_at, status);
CREATE INDEX idx_users_city_state ON users(city, state);

-- Create views for common queries
CREATE OR REPLACE VIEW feedback_summary AS
SELECT 
    f.id,
    f.title,
    f.status,
    f.priority,
    f.created_at,
    c.name as category_name,
    c.icon as category_icon,
    c.color_code as category_color,
    u.name as user_name,
    u.city as user_city
FROM feedback f
JOIN categories c ON f.category_id = c.id
JOIN users u ON f.user_id = u.id
WHERE f.anonymous = FALSE;

CREATE OR REPLACE VIEW category_stats AS
SELECT 
    c.id,
    c.name,
    c.icon,
    c.color_code,
    COUNT(f.id) as total_reports,
    COUNT(CASE WHEN f.status = 'RESOLVED' THEN 1 END) as resolved_reports,
    ROUND(
        (COUNT(CASE WHEN f.status = 'RESOLVED' THEN 1 END) * 100.0) / COUNT(f.id), 
        2
    ) as resolution_rate
FROM categories c
LEFT JOIN feedback f ON c.id = f.category_id
WHERE c.is_active = TRUE
GROUP BY c.id, c.name, c.icon, c.color_code
ORDER BY c.display_order;

-- Grant permissions (adjust as needed for your environment)
-- GRANT ALL PRIVILEGES ON citizen_feedback.* TO 'your_user'@'localhost';
-- FLUSH PRIVILEGES;

-- Show created tables
SHOW TABLES;

-- Show sample data
SELECT 'Categories' as table_name, COUNT(*) as record_count FROM categories
UNION ALL
SELECT 'Users' as table_name, COUNT(*) as record_count FROM users
UNION ALL
SELECT 'Statistics' as table_name, COUNT(*) as record_count FROM statistics;


