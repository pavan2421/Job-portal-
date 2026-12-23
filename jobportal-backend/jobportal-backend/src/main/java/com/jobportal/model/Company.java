package com.jobportal.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "companies")
@Getter @Setter @NoArgsConstructor
public class Company {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "recruiter_id", nullable = false, unique = true)
    private User recruiter;

    @Column(nullable = false, length = 150)
    private String name;

    private String website;
    private String location;

    @Column(length = 1200)
    private String description;

    private boolean verified = false;
}
