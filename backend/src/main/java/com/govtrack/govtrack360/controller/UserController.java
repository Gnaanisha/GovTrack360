package com.govtrack.govtrack360.controller;

import com.govtrack.govtrack360.entity.User;
import com.govtrack.govtrack360.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    // Register User
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {

        try {

            User savedUser = userService.saveUser(user);

            return ResponseEntity.ok(savedUser);

        } catch (Exception e) {

            return ResponseEntity.badRequest().body(e.getMessage());

        }

    }

    // Login User
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User user) {

        User loginUser = userService.loginUser(user.getEmail(), user.getPassword());

        if (loginUser != null) {

            return ResponseEntity.ok(loginUser);

        }

        return ResponseEntity.badRequest().body("Invalid Email or Password");

    }

    // Get All Users
    @GetMapping("/all")
    public List<User> getAllUsers() {

        return userService.getAllUsers();

    }

    // Get User By ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Integer id) {

        User user = userService.getUserById(id);

        if (user != null) {

            return ResponseEntity.ok(user);

        }

        return ResponseEntity.badRequest().body("User Not Found");

    }

    // Update User
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Integer id,
                                        @RequestBody User user) {

        User updatedUser = userService.updateUser(id, user);

        if (updatedUser != null) {

            return ResponseEntity.ok(updatedUser);

        }

        return ResponseEntity.badRequest().body("User Not Found");

    }

    // Delete User
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Integer id) {

        return ResponseEntity.ok(userService.deleteUser(id));

    }

    // Get Profile By Email
    @GetMapping("/profile/{email}")
    public ResponseEntity<?> getProfile(@PathVariable String email) {

        User user = userService.getUserByEmail(email);

        if (user != null) {

            return ResponseEntity.ok(user);

        }

        return ResponseEntity.badRequest().body("User Not Found");

    }

    // Update Profile
    @PutMapping("/profile/update/{email}")
    public ResponseEntity<?> updateProfile(@PathVariable String email,
                                           @RequestBody User user) {

        User updatedUser = userService.updateProfile(email, user);

        if (updatedUser != null) {

            return ResponseEntity.ok(updatedUser);

        }

        return ResponseEntity.badRequest().body("User Not Found");

    }

}