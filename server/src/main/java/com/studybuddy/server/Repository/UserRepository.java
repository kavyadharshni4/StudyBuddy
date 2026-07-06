package com.studybuddy.server.Repository;
import com.studybuddy.server.Model.UserModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<UserModel,Long> {

    Optional<UserModel> findByEmail(String email);

    List<UserModel> findByRole(String role);

    boolean existsByEmail(String email);

    boolean existsByMobile(String mobile);
}
