
package com.jobportal.dto;

import com.jobportal.model.Job;
import java.time.LocalDateTime;

public record JobResponse(
    Long id,
    String title,
    String companyName,
    String location,
    String employmentType,
    String salary,
    String description,
    String requiredSkills,
    LocalDateTime createdAt
) {
    public static JobResponse from(Job job) {
        return new JobResponse(
            job.getId(),
            job.getTitle(),
            job.getCompanyName(),
            job.getLocation(),
            job.getEmploymentType(),
            job.getSalary(),
            job.getDescription(),
            job.getRequiredSkills(),
            job.getCreatedAt()
        );
    }
}

