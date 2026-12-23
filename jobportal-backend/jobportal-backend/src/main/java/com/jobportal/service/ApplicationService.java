package com.jobportal.service;

import com.jobportal.model.*;
import com.jobportal.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ApplicationService {
    private final JobApplicationRepository applications;
    private final JobRepository jobs;
    private final UserRepository users;

    public ApplicationService(JobApplicationRepository applications, JobRepository jobs, UserRepository users) {
        this.applications = applications;
        this.jobs = jobs;
        this.users = users;
    }

    public JobApplication apply(Long jobId, String email) {
        User student = getUser(email);
        if (student.getRole() != Role.STUDENT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only students can apply for jobs");
        }
        Job job = jobs.findById(jobId)
                .filter(Job::isActive)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Active job not found"));
        if (applications.existsByJobIdAndStudentId(jobId, student.getId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You have already applied for this job");
        }
        JobApplication application = new JobApplication();
        application.setJob(job);
        application.setStudent(student);
        return applications.save(application);
    }

    public List<JobApplication> myApplications(String email) {
        User student = getUser(email);
        if (student.getRole() != Role.STUDENT) throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        return applications.findByStudentIdOrderByAppliedAtDesc(student.getId());
    }

    public List<JobApplication> recruiterApplications(String email) {
        User recruiter = getUser(email);
        if (recruiter.getRole() != Role.RECRUITER) throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        return applications.findByJobRecruiterIdOrderByAppliedAtDesc(recruiter.getId());
    }

    public JobApplication updateStatus(Long applicationId, ApplicationStatus status, String email) {
        User recruiter = getUser(email);
        if (recruiter.getRole() != Role.RECRUITER) throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        JobApplication application = applications.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
        if (!application.getJob().getRecruiter().getId().equals(recruiter.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot update this application");
        }
        application.setStatus(status);
        return applications.save(application);
    }

    private User getUser(String email) {
        return users.findByEmail(email).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }
}
