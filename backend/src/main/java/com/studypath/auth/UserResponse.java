package com.studypath.auth;

import java.util.UUID;

import com.studypath.user.Role;
import com.studypath.user.User;

public record UserResponse(
        UUID id,
        String firstName,
        String lastName,
        String email,
        Role role) {

    static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole());
    }
}