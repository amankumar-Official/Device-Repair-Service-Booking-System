package com.techvisit.dto;

import static org.assertj.core.api.Assertions.assertThat;

import com.techvisit.dto.admin.CreateTechnicianRequest;
import com.techvisit.dto.auth.RegisterCustomerRequest;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class PasswordPolicyValidationTest {

    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @ParameterizedTest
    @ValueSource(strings = {"short1!", "alllower1!", "ALLUPPER1!", "NoSpecial123", "NoDigit@abc", "Has Space@1"})
    void rejectsNonStandardPasswords(String weakPassword) {
        var registerReq = new RegisterCustomerRequest("Riya", "9876543210", "riya@example.test", weakPassword);
        var techReq = new CreateTechnicianRequest("Rohan", "rohan@techvisit.test", weakPassword, "Laptops");

        assertThat(validator.validateProperty(registerReq, "password")).isNotEmpty();
        assertThat(validator.validateProperty(techReq, "password")).isNotEmpty();
    }

    @Test
    void acceptsStandardStrongPassword() {
        var registerReq = new RegisterCustomerRequest("Riya", "9876543210", "riya@example.test", "Strong@123");
        var techReq = new CreateTechnicianRequest("Rohan", "rohan@techvisit.test", "Tech@2026!", "Laptops");

        assertThat(validator.validateProperty(registerReq, "password")).isEmpty();
        assertThat(validator.validateProperty(techReq, "password")).isEmpty();
    }
}
