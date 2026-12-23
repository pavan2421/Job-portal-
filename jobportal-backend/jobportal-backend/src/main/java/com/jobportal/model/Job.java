package com.jobportal.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "jobs")
@Getter @Setter @NoArgsConstructor
public class Job {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, length = 150)
    private String companyName;

    @Column(nullable = false, length = 150)
    private String location;

    @Column(nullable = false, length = 40)
    private String employmentType;

    @Column(length = 100)
    private String salary;

    @Column(nullable = false, length = 2500)
    private String description;

    @Column(length = 1000)
    private String requiredSkills;

    @ManyToOne(optional = false)
    @JoinColumn(name = "recruiter_id", nullable = false)
    private User recruiter;

    private boolean active = true;
    private LocalDateTime createdAt = LocalDateTime.now();
}
