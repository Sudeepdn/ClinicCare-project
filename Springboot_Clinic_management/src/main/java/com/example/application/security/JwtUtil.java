package com.example.application.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.Optional;

@Component
public class JwtUtil {

    // Keep your secure key (must be long enough for HS256)
    private static final SecretKey SECRET_KEY = Keys.hmacShaKeyFor(
            "MySuperSecureJwtSecretKeyForClinicApp2025!".getBytes()
    );

    // Default expiry (24 hours)
    private static final long EXPIRATION_MS = 1000L * 60 * 60 * 24;

    public String generateToken(String email, String role) {
        return Jwts.builder()
                .setSubject(email)
                .claim("role", role == null ? "USER" : role.toUpperCase())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
                .signWith(SECRET_KEY, SignatureAlgorithm.HS256)
                .compact();
    }

    
    public String generateToken(Long id, String email, String role) {
        return Jwts.builder()
                .setSubject(email)
                .claim("id", id)
                .claim("role", role == null ? "USER" : role.toUpperCase())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
                .signWith(SECRET_KEY, SignatureAlgorithm.HS256)
                .compact();
    }

    
    public static Claims extractClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(SECRET_KEY)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public static String extractEmail(String token) {
        return extractClaims(token).getSubject();
    }

    public String extractRole(String token) {
        return extractClaims(token).get("role", String.class);
    }

    public Optional<Long> extractId(String token) {
        try {
            Object idObj = extractClaims(token).get("id");
            if (idObj == null) return Optional.empty();
            if (idObj instanceof Integer) {
                return Optional.of(((Integer) idObj).longValue());
            } else if (idObj instanceof Long) {
                return Optional.of((Long) idObj);
            } else {
                // maybe stored as String
                return Optional.of(Long.parseLong(idObj.toString()));
            }
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    // alias for Spring Security username extraction
    public String extractUsername(String token) {
        return extractEmail(token);
    }

    // --------------------
    // Validation
    // --------------------

    public boolean isTokenValid(String token, String email) {
        if (token == null || token.isBlank()) return false;
        try {
            String tokenEmail = extractEmail(token);
            return email.equals(tokenEmail) && !isTokenExpired(token);
        } catch (Exception e) {
            return false;
        }
    }

    private boolean isTokenExpired(String token) {
        Date exp = extractClaims(token).getExpiration();
        return exp.before(new Date());
    }

}
