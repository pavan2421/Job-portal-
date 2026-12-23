package com.jobportal.controller;

import com.jobportal.model.ApplicationStatus;
import com.jobportal.model.JobApplication;
import com.jobportal.service.ApplicationService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    private final ApplicationService service;
    public ApplicationController(ApplicationService service) { this.service = service; }

    @PostMapping("/jobs/{jobId}")
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplication apply(@PathVariable Long jobId, Authentication auth) {
        return service.apply(jobId, auth.getName());
    }

    @GetMapping("/me")
    public List<JobApplication> myApplications(Authentication auth) {
        return service.myApplications(auth.getName());
    }

    @GetMapping("/recruiter")
    public List<JobApplication> recruiterApplications(Authentication auth) {
        return service.recruiterApplications(auth.getName());
    }

    @PatchMapping("/{applicationId}/status")
    public JobApplication updateStatus(@PathVariable Long applicationId,
                                       @RequestParam ApplicationStatus status,
                                       Authentication auth) {
        return service.updateStatus(applicationId, status, auth.getName());
    }
}
