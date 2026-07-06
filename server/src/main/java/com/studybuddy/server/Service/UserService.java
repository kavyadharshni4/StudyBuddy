package com.studybuddy.server.Service;
import com.studybuddy.server.Model.CourseModel;
import com.studybuddy.server.Model.UserModel;
import com.studybuddy.server.Repository.CourseRepository;
import com.studybuddy.server.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

import javax.management.RuntimeOperationsException;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public UserModel registerUser(UserModel user){
        if(userRepository.existsByEmail(user.getEmail())){
            throw new RuntimeException("Email already exists");
        }
        if(userRepository.existsByMobile(user.getMobile())){
            throw new RuntimeException("Mobile number already exists");
        }

        String hashedPassword=passwordEncoder.encode(user.getPassword());
        user.setPassword(hashedPassword);
        return userRepository.save(user);
    }

    public UserModel loginUser(String email,String password,String role){
        UserModel user=userRepository.findByEmail(email).orElseThrow(()-> new RuntimeException("User not found"));

        if(passwordEncoder.matches(user.getPassword(),password) || !user.getRole().equals(role)){
            throw new RuntimeException("Invalid email or password");
        }

        return user;
    }

    public UserModel getUserById(Long id){
        return userRepository.findById(id).orElseThrow(()-> new RuntimeException("User not found!"));
    }

    public UserModel enrollCourse(Long userId, Long courseId){
        UserModel user=userRepository.findById(userId).orElseThrow(()-> new RuntimeException("User does not exists"));

        CourseModel course=courseRepository.findById(courseId).orElseThrow(()-> new RuntimeException("Course does not exists"));

        user.getEnrolledCourses().add(course);
        return userRepository.save(user);
    }

    public UserModel updateUser(Long id, UserModel user){
        UserModel existingUser=userRepository.findById(id).orElseThrow(()->new RuntimeException("User not found!"));

        existingUser.setUsername(user.getUsername());
        return userRepository.save(existingUser);
    }

    public void deleteUser(Long id){
        UserModel user=userRepository.findById(id).orElseThrow(()->new RuntimeException("User not found!"));
        userRepository.delete(user);
    }

    public UserModel unenrollCourse(Long userId,Long courseId){
        UserModel user=userRepository.findById(userId).orElseThrow(()->new RuntimeException("User does not exists!"));

        CourseModel course=courseRepository.findById(courseId).orElseThrow(()->new RuntimeException("Course deos not exits!"));

        if(user.getEnrolledCourses().contains(course)){
            user.getEnrolledCourses().remove(course);
        }
        else{
            throw new RuntimeException("User does not enroll in this course");
        }

        return userRepository.save(user);
    }

    public List<UserModel> getUserData(String role){
        return userRepository.findByRole(role);
    }
}
