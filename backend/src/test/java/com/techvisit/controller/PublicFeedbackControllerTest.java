package com.techvisit.controller;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.techvisit.config.TechVisitProperties;
import com.techvisit.dto.publicapi.FeedbackRequest;
import com.techvisit.exception.EmailDeliveryException;
import com.techvisit.exception.GlobalExceptionHandler;
import com.techvisit.service.SmtpRegistrationMailSender;
import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.validation.beanvalidation.LocalValidatorFactoryBean;

class PublicFeedbackControllerTest {

    @Test
    void validatesAndDispatchesFeedbackAndMapsUnavailableSmtpTo503() throws Exception {
        List<FeedbackRequest> captured = new ArrayList<>();
        boolean[] failDelivery = {false};

        SmtpRegistrationMailSender mailSender = new SmtpRegistrationMailSender(
                new JavaMailSenderImpl(),
                new TechVisitProperties()
        ) {
            @Override
            public void sendSupportFeedback(FeedbackRequest request) {
                if (failDelivery[0]) {
                    throw new EmailDeliveryException("Support messaging is not configured yet.");
                }
                captured.add(request);
            }
        };

        LocalValidatorFactoryBean validator = new LocalValidatorFactoryBean();
        validator.afterPropertiesSet();

        MockMvc mockMvc = MockMvcBuilders
                .standaloneSetup(new PublicBookingController(null, mailSender))
                .setControllerAdvice(new GlobalExceptionHandler(Clock.systemUTC()))
                .setValidator(validator)
                .build();

        mockMvc.perform(post("/api/public/feedback")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Ananya Sharma",
                                  "email": "ananya@example.com",
                                  "category": "Question",
                                  "subject": "Slot timing",
                                  "message": "Can I change my visit window?"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sent").value(true));

        assertThat(captured).hasSize(1);
        assertThat(captured.get(0).email()).isEqualTo("ananya@example.com");
        assertThat(captured.get(0).category()).isEqualTo("Question");

        mockMvc.perform(post("/api/public/feedback")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "",
                                  "email": "bad-email",
                                  "category": "Invalid",
                                  "subject": "",
                                  "message": ""
                                }
                                """))
                .andExpect(status().isBadRequest());

        failDelivery[0] = true;
        mockMvc.perform(post("/api/public/feedback")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Ananya Sharma",
                                  "email": "ananya@example.com",
                                  "category": "Feedback",
                                  "subject": "Great work",
                                  "message": "Very clear tracking."
                                }
                                """))
                .andExpect(status().isServiceUnavailable());
    }
}
