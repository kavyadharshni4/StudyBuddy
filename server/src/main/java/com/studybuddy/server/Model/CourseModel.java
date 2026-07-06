package com.studybuddy.server.Model;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name="courses")
@Data
public class CourseModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String duration;
}
