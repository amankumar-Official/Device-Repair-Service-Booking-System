package com.techvisit.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterCustomerRequest(
        @NotBlank(message = "Full name is required.")
        @Size(max = 120, message = "Full name must be 120 characters or fewer.")
        String fullName,

        @NotBlank(message = "Mobile number is required.")
        @Size(max = 20, message = "Mobile number must be 20 characters or fewer.")
        String phone,

        @NotBlank(message = "Email address is required.")
        @Email(message = "Enter a valid email address.")
        @Size(max = 180, message = "Email must be 180 characters or fewer.")
        String email,

        @NotBlank(message = "Password is required.")
        @Size(min = 8, max = 100, message = "Password must be between 8 and 100 characters.")
        @Pattern(regexp = PASSWORD_REGEX, message = PASSWORD_MESSAGE)
        String password,

        @Size(max = 12, message = "Email OTP must be 6 digits.")
        String emailOtp,

        @Size(max = 2000, message = "OTP verification token is invalid.")
        String otpToken,

        @Size(max = 25, message = "Verification job number must be 25 characters or fewer.")
        String verificationJobNumber,

        @Size(max = 100, message = "Verification tracking code must be 100 characters or fewer.")
        String verificationTrackingCode
) {
    public static final String PASSWORD_REGEX =
            "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9\\s])\\S{8,100}$";
    public static final String PASSWORD_MESSAGE =
            "Password must be 8–100 characters with uppercase, lowercase, a number, and a special character (no spaces).";

    public RegisterCustomerRequest(String fullName, String phone, String email, String password) {
        this(fullName, phone, email, password, null, null, null, null);
    }
}
