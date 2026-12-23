package com.jobportal.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class JobRequest {
    @NotBlank private String title;
    @NotBlank private String companyName;
    @NotBlank private String location;
    @NotBlank private String employmentType;
    private String salary;
    @NotBlank private String description;
    private String requiredSkills;
}
