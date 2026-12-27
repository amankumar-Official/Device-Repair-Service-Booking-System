package com.techvisit.dto.auth;

public record VerifyEmailOtpResponse(
        String email,
        boolean verified
) {
}
