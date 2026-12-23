package com.jobportal.service;

import com.jobportal.dto.StudentProfileRequest;
import com.jobportal.model.*;
import com.jobportal.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ProfileService {
    private final UserRepository users;
    private final StudentProfileRepository profiles;

    public ProfileService(UserRepository users, StudentProfileRepository profiles) {
        this.users = users;
        this.profiles = profiles;
    }

    public StudentProfile get(String email) {
        User user = getStudent(email);
        return profiles.findByUserId(user.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found"));
    }

    public StudentProfile update(StudentProfileRequest request, String email) {
        User user = getStudent(email);
        StudentProfile profile = profiles.findByUserId(user.getId()).orElseGet(() -> {
            StudentProfile p = new StudentProfile();
            p.setUser(user);
            return p;
        });
        profile.setPhone(request.getPhone());
        profile.setCollege(request.getCollege());
        profile.setDegree(request.getDegree());
        profile.setGraduationYear(request.getGraduationYear());
        profile.setSkills(request.getSkills());
        profile.setResumeUrl(request.getResumeUrl());
        profile.setBio(request.getBio());
        return profiles.save(profile);
    }

    private User getStudent(String email) {
        User user = users.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        if (user.getRole() != Role.STUDENT) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Student account required");
        return user;
    }
}
