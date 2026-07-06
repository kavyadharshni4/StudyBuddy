package com.studybuddy.server.Controller;
import com.studybuddy.server.Model.UserModel;
import com.studybuddy.server.Service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    ResponseEntity<?> registerUser(@Valid @RequestBody UserModel user){
        try{
            UserModel registeredUser=userService.registerUser(user);
            return new ResponseEntity<>(registeredUser, HttpStatus.CREATED);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/login")
    ResponseEntity<?> loginUser(@RequestBody UserModel user){
        try{
            UserModel loginUser=userService.loginUser(user.getEmail(),user.getPassword(),user.getRole());
            return new ResponseEntity<>(loginUser,HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    ResponseEntity<?> getUserById(@PathVariable Long id){
        try{
            UserModel user=userService.getUserById(id);
            return new ResponseEntity<>(user,HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/{userId}/enroll/{courseId}")
    ResponseEntity<?> enrollCourse(@PathVariable Long userId,@PathVariable Long courseId){
        try{
            UserModel user=userService.enrollCourse(userId,courseId);
            return new ResponseEntity<>(user,HttpStatus.CREATED);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/update/{id}")
    ResponseEntity<?> updateUser(@PathVariable Long id,@RequestBody UserModel user){
        try{
            UserModel updatedUser=userService.updateUser(id,user);
            return new ResponseEntity<>(updatedUser,HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/delete/{id}")
    ResponseEntity<?> deleteUser(@PathVariable Long id){
        try{
            userService.deleteUser(id);
            return new ResponseEntity<>("User deleted successfully!!",HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{userId}/unenroll/{courseId}")
    ResponseEntity<?> unenrollCourse(@PathVariable Long userId,@PathVariable Long courseId){
        try{
            UserModel user=userService.unenrollCourse(userId,courseId);
            return new ResponseEntity<>(user,HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/allusers/{role}")
    ResponseEntity<List<UserModel>> getUserData(@PathVariable String role){
        return new ResponseEntity<>(userService.getUserData(role),HttpStatus.OK);
    }

}
