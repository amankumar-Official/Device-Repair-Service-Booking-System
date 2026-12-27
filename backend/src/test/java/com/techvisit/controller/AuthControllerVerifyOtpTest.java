package com.techvisit.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.techvisit.config.TechVisitProperties;
import com.techvisit.dto.auth.SendEmailOtpRequest;
import com.techvisit.dto.auth.SendEmailOtpResponse;
import com.techvisit.exception.GlobalExceptionHandler;
import com.techvisit.repository.UserRepository;
import com.techvisit.security.JwtService;
import com.techvisit.service.EmailOtpService;
import com.techvisit.service.SmtpRegistrationMailSender;
import java.lang.reflect.Proxy;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.Base64;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.validation.beanvalidation.LocalValidatorFactoryBean;

class AuthControllerVerifyOtpTest {

    private MockMvc mockMvc;
    private EmailOtpService emailOtpService;
    private AtomicReference<String> lastOtp;

    @BeforeEach
    void setUp() {
        TechVisitProperties props = new TechVisitProperties();
        props.getJwt().setSecret(Base64.getEncoder().encodeToString(
                "TechVisit-Unit-Test-Secret-Key-At-Least-64-Bytes-Long-1234567890!".getBytes()));
        props.getJwt().setIssuer("techvisit-unit");

        Clock fixedClock = Clock.fixed(Instant.parse("2026-12-27T12:00:00Z"), ZoneOffset.UTC);
        JwtService jwtService = new JwtService(props, fixedClock);
        UserRepository userRepository = (UserRepository) Proxy.newProxyInstance(
                UserRepository.class.getClassLoader(),
                new Class<?>[]{UserRepository.class},
                (proxy, method, args) -> {
                    if ("existsByEmailIgnoreCase".equals(method.getName())) {
                        return false;
                    }
                    throw new UnsupportedOperationException(method.getName());
                }
        );

        lastOtp = new AtomicReference<>();
        SmtpRegistrationMailSender mailSender = new SmtpRegistrationMailSender(null, props) {
            @Override
            public void sendRegistrationOtp(
                    String recipientEmail,
                    String recipientName,
                    String rawOtp,
                    int expiryMinutes
            ) {
                lastOtp.set(rawOtp);
            }
        };

        emailOtpService = new EmailOtpService(userRepository, jwtService, mailSender, fixedClock);
        AuthController controller = new AuthController(
                null,
                emailOtpService,
                props,
                CookieCsrfTokenRepository.withHttpOnlyFalse()
        );
        LocalValidatorFactoryBean validator = new LocalValidatorFactoryBean();
        validator.afterPropertiesSet();

        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler(fixedClock))
                .setValidator(validator)
                .build();
    }

    @Test
    void verifyEmailOtpEndpointValidatesInputsRejectsWrongCodeAndSucceedsForValidCode() throws Exception {
        SendEmailOtpResponse sent = emailOtpService.sendCustomerRegistrationOtp(
                new SendEmailOtpRequest("riya@example.test", "Riya Mehta"));
        String validOtp = lastOtp.get();
        String wrongOtp = "000000".equals(validOtp) ? "999999" : "000000";

        // Bean Validation catches invalid email & blank OTP before service call
        mockMvc.perform(post("/api/auth/register/verify-email-otp")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"not-an-email","emailOtp":"","otpToken":"tok"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.email").isNotEmpty())
                .andExpect(jsonPath("$.fieldErrors.emailOtp").isNotEmpty());

        // Missing otpToken returns 400 with otpToken error
        mockMvc.perform(post("/api/auth/register/verify-email-otp")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"riya@example.test","emailOtp":"%s","otpToken":""}
                                """.formatted(validOtp)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.otpToken").isNotEmpty());

        // Wrong OTP returns 400 with emailOtp error
        mockMvc.perform(post("/api/auth/register/verify-email-otp")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"riya@example.test","emailOtp":"%s","otpToken":"%s"}
                                """.formatted(wrongOtp, sent.otpToken())))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.emailOtp").isNotEmpty());

        // Valid OTP returns 200 verified=true and keeps nonce unconsumed for final /register
        mockMvc.perform(post("/api/auth/register/verify-email-otp")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"Riya@Example.test","emailOtp":"%s","otpToken":"%s"}
                                """.formatted(validOtp, sent.otpToken())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("riya@example.test"))
                .andExpect(jsonPath("$.verified").value(true));
    }
}
