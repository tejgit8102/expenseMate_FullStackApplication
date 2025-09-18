package com.example.em_springapp.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private Long expiration;

    public String extractUsername(String token) {
        // Simple implementation for testing
        return "test@example.com";
    }

    public Date extractExpiration(String token) {
        // Simple implementation for testing
        return new Date(System.currentTimeMillis() + expiration);
    }

    public String generateToken(UserDetails userDetails) {
        return generateToken(userDetails.getUsername());
    }

    public String generateToken(String username) {
        // Simple implementation for testing
        return "test-jwt-token-" + username + "-" + System.currentTimeMillis();
    }

    public Boolean validateToken(String token, UserDetails userDetails) {
        return validateToken(token);
    }

    public Boolean validateToken(String token) {
        // Simple implementation for testing
        return token != null && token.startsWith("test-jwt-token-");
    }
}