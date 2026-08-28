package com.inboxguard.web.controller;

import jakarta.servlet.http.HttpServletResponse;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class AuthControllerTest {

    private AuthController controller;

    @BeforeEach
    void setUp() {
        controller = new AuthController();
        ReflectionTestUtils.setField(controller, "devAuth", false);
    }

    @Test
    void status_reports_placeholder_credentials_as_not_configured() {
        setCredentials("dev-placeholder", "dev-placeholder");

        var response = controller.status();

        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().googleConfigured()).isFalse();
        assertThat(response.getBody().developmentAuth()).isFalse();
    }

    @Test
    void status_reports_real_credentials_as_configured() {
        setCredentials("client.apps.googleusercontent.com", "client-secret");

        var response = controller.status();

        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().googleConfigured()).isTrue();
    }

    @Test
    void google_login_stops_before_google_when_credentials_are_missing() throws Exception {
        setCredentials("dev-placeholder", "dev-placeholder");
        HttpServletResponse response = mock(HttpServletResponse.class);

        controller.googleLogin(response);

        verify(response).sendError(
            HttpServletResponse.SC_SERVICE_UNAVAILABLE,
            "Google OAuth is not configured"
        );
    }

    @Test
    void google_login_redirects_when_credentials_are_configured() throws Exception {
        setCredentials("client.apps.googleusercontent.com", "client-secret");
        HttpServletResponse response = mock(HttpServletResponse.class);

        controller.googleLogin(response);

        verify(response).sendRedirect("/oauth2/authorization/google");
    }

    private void setCredentials(String clientId, String clientSecret) {
        ReflectionTestUtils.setField(controller, "googleClientId", clientId);
        ReflectionTestUtils.setField(controller, "googleClientSecret", clientSecret);
    }
}
