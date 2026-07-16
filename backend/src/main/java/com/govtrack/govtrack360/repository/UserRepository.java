package com.govtrack.govtrack360.repository;
import com.govtrack.govtrack360.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    // Login using email and password
    User findByEmailAndPassword(String email, String password);
    // Check whether email already exists
    boolean existsByEmail(String email);
    // Find user by email
    Optional<User> findByEmail(String email);
}