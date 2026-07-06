package com.studybuddy.server.Controller;
import com.studybuddy.server.Model.CourseModel;
import com.studybuddy.server.Service.CourseService;
import com.studybuddy.server.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/course")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @PostMapping("/newcourse")
    ResponseEntity<CourseModel> createCourse(@RequestBody CourseModel course){
        CourseModel createdCourse=courseService.createCourse(course);
        return new ResponseEntity<>(createdCourse, HttpStatus.CREATED);
    }

    @GetMapping("/allcourses")
    ResponseEntity<List<CourseModel>> getAllCourse(){
        return new ResponseEntity<>(courseService.getAllCourse(),HttpStatus.OK);
    }

    @GetMapping("/allcourses/{id}")
    ResponseEntity<List<CourseModel>> getAllAvailableCourse(@PathVariable Long id){
        return new ResponseEntity<>(courseService.getAllAvailableCourse(id),HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    ResponseEntity<?> deleteCourse(@PathVariable Long id){
        try{
            courseService.deleteCourse(id);
            return new ResponseEntity<>("Course deleted successfully",HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/enrolledcourse/{id}")
    ResponseEntity<?> getEnrolledCourse(@PathVariable Long id){
        try{
            Set<CourseModel> courses=courseService.getEnrolledCourse(id);
            return new ResponseEntity<>(courses,HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
        }
    }
}