package com.studypath.auth;

public record AuthResponse(String token, UserResponse user) {
}