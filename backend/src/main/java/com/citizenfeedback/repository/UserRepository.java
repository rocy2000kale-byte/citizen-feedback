package com.citizenfeedback.repository;

import com.citizenfeedback.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
    
    boolean existsByEmail(String email);
    
    List<User> findByRole(User.UserRole role);
    
    List<User> findByIsActiveTrue();
    
    @Query("SELECT u FROM User u WHERE u.email LIKE %:email% OR u.name LIKE %:name%")
    List<User> findByEmailOrNameContaining(@Param("email") String email, @Param("name") String name);
    
    @Query("SELECT COUNT(u) FROM User u WHERE u.role = 'CITIZEN'")
    long countCitizens();
    
    @Query("SELECT COUNT(u) FROM User u WHERE u.createdAt >= :startDate")
    long countUsersCreatedAfter(@Param("startDate") java.time.LocalDateTime startDate);
}
