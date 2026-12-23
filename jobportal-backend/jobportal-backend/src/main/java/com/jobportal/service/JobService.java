package com.jobportal.service;

import com.jobportal.dto.JobRequest;
import com.jobportal.model.*;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class JobService {
    private final JobRepository jobs;
    private final UserRepository users;

    public JobService(JobRepository jobs, UserRepository users) {
        this.jobs = jobs;
        this.users = users;
    }

    public List<Job> list(String keyword) {
        if (keyword == null || keyword.isBlank()) return jobs.findByActiveTrueOrderByCreatedAtDesc();
        return jobs.findByActiveTrueAndTitleContainingIgnoreCaseOrderByCreatedAtDesc(keyword.trim());
    }

    public Job create(JobRequest request, String email) {
        User recruiter = getUser(email);
        if (recruiter.getRole() != Role.RECRUITER) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only recruiters can post jobs");
        }
        Job job = new Job();
        copy(request, job);
        job.setRecruiter(recruiter);
        return jobs.save(job);
    }

    public Job update(Long id, JobRequest request, String email) {
        Job job = jobs.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        if (!job.getRecruiter().getEmail().equals(email)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot edit this job");
        }
        copy(request, job);
        return jobs.save(job);
    }

    public void deactivate(Long id, String email) {
        Job job = jobs.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        if (!job.getRecruiter().getEmail().equals(email)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot close this job");
        }
        job.setActive(false);
        jobs.save(job);
    }

    private void copy(JobRequest request, Job job) {
        job.setTitle(request.getTitle());
        job.setCompanyName(request.getCompanyName());
        job.setLocation(request.getLocation());
        job.setEmploymentType(request.getEmploymentType());
        job.setSalary(request.getSalary());
        job.setDescription(request.getDescription());
        job.setRequiredSkills(request.getRequiredSkills());
    }

    private User getUser(String email) {
        return users.findByEmail(email).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }

    
    public List<Job> getRecruiterJobs(String email) {

    User recruiter = getUser(email);

    if (recruiter.getRole() != Role.RECRUITER) {
        throw new ResponseStatusException(
            HttpStatus.FORBIDDEN,
            "Only recruiters can view their jobs"
        );
    }

    return jobs.findByRecruiterEmailOrderByCreatedAtDesc(email);
}
}
