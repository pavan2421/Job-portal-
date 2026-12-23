package com.jobportal.controller;

import com.jobportal.dto.StudentProfileRequest;
import com.jobportal.model.StudentProfile;
import com.jobportal.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students/me/profile")
public class ProfileController {
    private final ProfileService service;
    public ProfileController(ProfileService service) { this.service = service; }

    @GetMapping
    public StudentProfile get(Authentication auth) {
        return service.get(auth.getName());
    }

    @PutMapping
    public StudentProfile update(@Valid @RequestBody StudentProfileRequest request, Authentication auth) {
        return service.update(request, auth.getName());
    }
}
