package com.techvisit.dto.publicapi;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * Payload submitted from the public Help & feedback page.
 */
public record FeedbackRequest(
        @NotBlank(message = "Name is required.")
        @Size(max = 120, message = "Name must be 120 characters or fewer.")
        String name,

        @NotBlank(message = "Email is required.")
        @Email(message = "Enter a valid email address.")
        @Size(max = 180, message = "Email must be 180 characters or fewer.")
        String email,

        @NotBlank(message = "Category is required.")
        @Pattern(
                regexp = "Question|Suggestion|Repair issue|Account / OTP help|Feedback",
                message = "Choose a valid inquiry type."
        )
        String category,

        @NotBlank(message = "Subject is required.")
        @Size(max = 160, message = "Subject must be 160 characters or fewer.")
        String subject,

        @NotBlank(message = "Message is required.")
        @Size(max = 2000, message = "Message must be 2000 characters or fewer.")
        String message
) {
}
