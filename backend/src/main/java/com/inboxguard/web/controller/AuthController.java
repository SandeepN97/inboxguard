package com.inboxguard.web.controller;

import com.inboxguard.web.dto.AuthUserResponse;
import com.inboxguard.web.dto.AuthStatusResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Value("${app.dev-auth:false}")
    private boolean devAuth;

    @Value("${spring.security.oauth2.client.registration.google.client-id:}")
    private String googleClientId;

    @Value("${spring.security.oauth2.client.registration.google.client-secret:}")
    private String googleClientSecret;

    @GetMapping("/status")
    public ResponseEntity<AuthStatusResponse> status() {
        return ResponseEntity.ok(new AuthStatusResponse(googleConfigured(), devAuth));
    }

    @GetMapping("/me")
    public ResponseEntity<AuthUserResponse> me() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof OAuth2User user) {
            return ResponseEntity.ok(new AuthUserResponse(
                user.getAttribute("email"),
                user.getAttribute("name"),
                user.getAttribute("picture")
            ));
        }
        if (devAuth) {
            return ResponseEntity.ok(new AuthUserResponse(
                "dev@inboxguard.local", "Dev User", null
            ));
        }
        return ResponseEntity.status(401).build();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request, HttpServletResponse response) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null) {
            new SecurityContextLogoutHandler().logout(request, response, auth);
        }
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/google")
    public void googleLogin(HttpServletResponse response) throws IOException {
        if (!googleConfigured()) {
            response.sendError(
                HttpServletResponse.SC_SERVICE_UNAVAILABLE,
                "Google OAuth is not configured"
            );
            return;
        }
        response.sendRedirect("/oauth2/authorization/google");
    }

    private boolean googleConfigured() {
        return hasRealValue(googleClientId) && hasRealValue(googleClientSecret);
    }

    private boolean hasRealValue(String value) {
        return value != null && !value.isBlank() && !"dev-placeholder".equals(value);
    }
}
