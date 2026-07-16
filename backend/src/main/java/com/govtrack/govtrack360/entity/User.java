package com.govtrack.govtrack360.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer userId;

    private String name;

    private String email;

    private String password;

    private Integer age;

    private String gender;

    private String phone;

    private String state;

    private String city;

    private String qualification;

    private String department;

    private Integer graduationYear;

    private Double cgpa;

    private String skills;

    private String interestedCategory;

    private String preferredJobLocation;

    private String role = "USER";

    private LocalDateTime createdAt;


    @PrePersist
    public void beforeSave(){

        createdAt = LocalDateTime.now();

        if(role == null){
            role = "USER";
        }

    }

}