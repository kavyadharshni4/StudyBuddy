package com.studybuddy.server.Repository;
import com.studybuddy.server.Model.CourseModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface CourseRepository extends JpaRepository<CourseModel,Long> {

    @Query("SELECT c from CourseModel c where c.id not in" +
            "(SELECT uc.id from UserModel u join enrolledCourses uc where u.id=:userid)"
    )
    List<CourseModel> findAllAvailableCourses(@Param("userid") Long id);
}
