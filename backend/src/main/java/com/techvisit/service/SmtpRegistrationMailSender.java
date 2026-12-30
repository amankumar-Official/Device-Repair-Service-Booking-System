package com.techvisit.service;

import com.techvisit.config.TechVisitProperties;
import com.techvisit.dto.publicapi.FeedbackRequest;
import com.techvisit.exception.EmailDeliveryException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

/**
 * Sends customer registration OTP emails via configured SMTP credentials.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class SmtpRegistrationMailSender {

    private final JavaMailSender mailSender;
    private final TechVisitProperties properties;

    @Value("${spring.mail.host:}")
    private String mailHost;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    public void sendRegistrationOtp(String recipientEmail, String recipientName, String rawOtp, int expiryMinutes) {
        if (mailHost == null || mailHost.isBlank()
                || mailUsername == null || mailUsername.isBlank()
                || mailPassword == null || mailPassword.isBlank()) {
            throw new EmailDeliveryException(
                    "Email OTP delivery is not configured yet. Set MAIL_HOST, MAIL_USERNAME, and MAIL_PASSWORD in backend/.env and restart the backend.");
        }

        String fromAddress = (properties.getMail().getFrom() != null && !properties.getMail().getFrom().isBlank())
                ? properties.getMail().getFrom().trim()
                : mailUsername.trim();
        String greetingName = (recipientName != null && !recipientName.isBlank())
                ? recipientName.trim()
                : "Customer";

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromAddress);
        message.setTo(recipientEmail);
        message.setSubject("TechVisit Account Verification OTP");
        message.setText("""
                Hello %s,

                Your 6-digit OTP to create your TechVisit customer account is: %s

                This code expires in %d minutes. If you did not request this account, you can ignore this email.

                TechVisit Service Center
                """.formatted(greetingName, rawOtp, expiryMinutes));

        try {
            mailSender.send(message);
        } catch (MailException ex) {
            log.warn("Failed to deliver registration email OTP via SMTP host {}: {}", mailHost, ex.getClass().getSimpleName());
            throw new EmailDeliveryException(
                    "Could not send verification email right now. Check SMTP credentials in backend/.env and try again.");
        }
    }

    public void sendSupportFeedback(FeedbackRequest request) {
        if (mailHost == null || mailHost.isBlank()
                || mailUsername == null || mailUsername.isBlank()
                || mailPassword == null || mailPassword.isBlank()) {
            throw new EmailDeliveryException(
                    "Support messaging is not configured yet. Please email us directly or configure SMTP credentials.");
        }

        String fromAddress = (properties.getMail().getFrom() != null && !properties.getMail().getFrom().isBlank())
                ? properties.getMail().getFrom().trim()
                : mailUsername.trim();
        String safeName = stripHeaderBreaks(request.name());
        String safeEmail = stripHeaderBreaks(request.email());
        String safeCategory = stripHeaderBreaks(request.category());
        String safeSubject = stripHeaderBreaks(request.subject());

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromAddress);
        message.setTo(fromAddress);
        message.setReplyTo(safeEmail);
        message.setSubject("[TechVisit " + safeCategory + "] " + safeSubject);
        message.setText("""
                New message from TechVisit Help & Feedback form:

                Name: %s
                Email: %s
                Type: %s
                Subject: %s

                Message:
                %s
                """.formatted(safeName, safeEmail, safeCategory, safeSubject, request.message().trim()));

        try {
            mailSender.send(message);
        } catch (MailException ex) {
            log.warn("Failed to deliver support feedback email via SMTP host {}: {}", mailHost, ex.getClass().getSimpleName());
            throw new EmailDeliveryException(
                    "Could not send your message right now. Please try again later.");
        }
    }

    private String stripHeaderBreaks(String value) {
        return value == null ? "" : value.replace('\r', ' ').replace('\n', ' ').trim();
    }
}
