package com.studybuddy.server.Service;
import com.studybuddy.server.Model.CourseModel;
import com.studybuddy.server.Model.UserModel;
import com.studybuddy.server.Repository.CourseRepository;
import com.studybuddy.server.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    public CourseModel createCourse(CourseModel course){
        return courseRepository.save(course);
    }

    public List<CourseModel> getAllCourse(){
        return courseRepository.findAll();
    }

    public List<CourseModel> getAllAvailableCourse(Long id){
        return courseRepository.findAllAvailableCourses(id);
    }

    public void deleteCourse(Long id){
        CourseModel course=courseRepository.findById(id).orElseThrow(()->new RuntimeException("Course not found"));
        courseRepository.delete(course);
    }

    public Set<CourseModel> getEnrolledCourse(Long id){
        UserModel user=userRepository.findById(id).orElseThrow(()->new RuntimeException("User not found"));
        return user.getEnrolledCourses();
    }
}
