package com.techvisit.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.techvisit.config.TechVisitProperties;
import com.techvisit.dto.auth.SendEmailOtpRequest;
import com.techvisit.dto.auth.SendEmailOtpResponse;
import com.techvisit.dto.auth.VerifyEmailOtpRequest;
import com.techvisit.dto.auth.VerifyEmailOtpResponse;
import com.techvisit.exception.BadRequestException;
import com.techvisit.repository.UserRepository;
import com.techvisit.security.JwtService;
import java.lang.reflect.Proxy;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.Base64;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class EmailOtpServiceTest {

    private AtomicReference<String> lastOtp;
    private AtomicReference<String> lastRecipient;
    private EmailOtpService emailOtpService;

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
        lastRecipient = new AtomicReference<>();
        SmtpRegistrationMailSender mailSender = new SmtpRegistrationMailSender(null, props) {
            @Override
            public void sendRegistrationOtp(
                    String recipientEmail,
                    String recipientName,
                    String rawOtp,
                    int expiryMinutes
            ) {
                lastRecipient.set(recipientEmail);
                lastOtp.set(rawOtp);
            }
        };

        emailOtpService = new EmailOtpService(userRepository, jwtService, mailSender, fixedClock);
    }

    @Test
    void checksRegistrationOtpWithoutConsumingNonceUntilAccountCreation() {
        SendEmailOtpResponse sent = emailOtpService.sendCustomerRegistrationOtp(
                new SendEmailOtpRequest("Riya@Example.test", "Riya Mehta"));
        assertThat(lastRecipient.get()).isEqualTo("riya@example.test");
        String sentOtp = lastOtp.get();
        assertThat(sentOtp).matches("\\d{6}");
        String wrongOtp = "000000".equals(sentOtp) ? "999999" : "000000";

        assertThatThrownBy(() -> emailOtpService.checkRegistrationOtp(
                new VerifyEmailOtpRequest("riya@example.test", wrongOtp, sent.otpToken())))
                .isInstanceOf(BadRequestException.class);

        VerifyEmailOtpResponse checked = emailOtpService.checkRegistrationOtp(
                new VerifyEmailOtpRequest("Riya@Example.test", sentOtp, sent.otpToken()));
        assertThat(checked.email()).isEqualTo("riya@example.test");
        assertThat(checked.verified()).isTrue();

        // Nonce remains usable for final registration consumption, then rejects reuse afterwards.
        EmailOtpService.VerifiedOtpReceipt receipt = emailOtpService.verifyRegistrationOtp(
                "riya@example.test", sentOtp, sent.otpToken());
        receipt.markConsumed();

        assertThatThrownBy(() -> emailOtpService.verifyRegistrationOtp(
                "riya@example.test", sentOtp, sent.otpToken()))
                .isInstanceOf(BadRequestException.class);
    }
}
