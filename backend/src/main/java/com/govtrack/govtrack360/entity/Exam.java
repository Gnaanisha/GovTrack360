package com.govtrack.govtrack360.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
@Entity
@Table(name = "exams")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Exam {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer examId;
    private String examName;
    private String organization;
    private String category;
    private String qualification;
    private Integer minimumAge;
    private Integer maximumAge;
    private String eligibleDepartments;
    private Double minimumCgpa;
    private String examMode;
    private LocalDate applicationStartDate;
    private LocalDate applicationEndDate;
    private String officialWebsite;
    private String description;
    private String status;
}