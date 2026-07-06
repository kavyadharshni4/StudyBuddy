package com.studybuddy.server.Model;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name="users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY )
    private Long id;
    private String username;

    @Email(message="Please provide a valid email ID format")
    @Column(unique = true)
    @NotBlank(message="Email cannot be blank")
    private String email;
    private String password;

    @Pattern(regexp= "^[0-9]{10}$" ,message="The phone number length must be 10")
    @NotBlank(message = "The number should not be blank")
    @Column(unique = true)
    private String mobile;
    private String role;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name="user_courses",
            joinColumns = @JoinColumn(name="user_id"),
            inverseJoinColumns = @JoinColumn(name="course_id")
    )
    private Set<CourseModel> enrolledCourses=new HashSet<>();
}
