package com.jobportal.dto;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class StudentProfileRequest {
    private String phone;
    private String college;
    private String degree;
    private Integer graduationYear;
    private String skills;
    private String resumeUrl;
    private String bio;
}
