package com.citizenfeedback.dto;

import com.citizenfeedback.entity.Feedback;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FeedbackResponse {

    private Long id;
    private String title;
    private String description;
    private String category;
    private String priority;
    private String status;
    private String location;
    private String contactPreference;
    private Boolean anonymous;
    private String attachments;
    private String adminNotes;
    private LocalDateTime resolutionDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private UserSummary user;

    public static FeedbackResponse fromEntity(Feedback feedback) {
        FeedbackResponse response = new FeedbackResponse();
        response.setId(feedback.getId());
        response.setTitle(feedback.getTitle());
        response.setDescription(feedback.getDescription());
        response.setCategory(feedback.getCategory().name());
        response.setPriority(feedback.getPriority().name());
        response.setStatus(feedback.getStatus().name());
        response.setLocation(feedback.getLocation());
        response.setContactPreference(feedback.getContactPreference());
        response.setAnonymous(feedback.getAnonymous());
        response.setAttachments(feedback.getAttachments());
        response.setAdminNotes(feedback.getAdminNotes());
        response.setResolutionDate(feedback.getResolutionDate());
        response.setCreatedAt(feedback.getCreatedAt());
        response.setUpdatedAt(feedback.getUpdatedAt());
        
        if (feedback.getUser() != null) {
            response.setUser(UserSummary.fromEntity(feedback.getUser()));
        }
        
        return response;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserSummary {
        private Long id;
        private String name;
        private String email;
        private String city;
        private String state;

        public static UserSummary fromEntity(com.citizenfeedback.entity.User user) {
            UserSummary summary = new UserSummary();
            summary.setId(user.getId());
            summary.setName(user.getName());
            summary.setEmail(user.getEmail());
            summary.setCity(user.getCity());
            summary.setState(user.getState());
            return summary;
        }
    }
}
