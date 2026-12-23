package com.jobportal.dto;

import com.jobportal.model.Role;

public record AuthResponse(String token, Long id, String fullName, String email, Role role) {}
