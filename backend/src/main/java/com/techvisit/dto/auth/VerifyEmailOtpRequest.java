package com.techvisit.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record VerifyEmailOtpRequest(
        @NotBlank(message = "Email address is required.")
        @Email(message = "Enter a valid email address.")
        @Size(max = 180, message = "Email must be 180 characters or fewer.")
        String email,

        @NotBlank(message = "Enter the 6-digit email verification OTP.")
        @Size(max = 20, message = "Invalid email verification OTP.")
        String emailOtp,

        @Size(max = 2048, message = "Invalid email OTP token.")
        String otpToken
) {
}
