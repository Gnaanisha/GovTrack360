package com.govtrack.govtrack360.service;

import com.govtrack.govtrack360.entity.User;
import com.govtrack.govtrack360.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Register User
    public User saveUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        return userRepository.save(user);

    }

    // Login User
    // Login
    public User loginUser(String email, String password) {

        User user = userRepository.findByEmail(email).orElse(null);

        if (user != null && user.getPassword().equals(password)) {
            return user;
        }

        return null;
    }

    // Get All Users
    public List<User> getAllUsers() {

        return userRepository.findAll();

    }

    // Get User By ID
    public User getUserById(Integer id) {

        return userRepository.findById(id).orElse(null);

    }

    // Update User
    public User updateUser(Integer id, User newUser) {

        User oldUser = userRepository.findById(id).orElse(null);

        if (oldUser == null) {
            return null;
        }

        oldUser.setName(newUser.getName());
        oldUser.setEmail(newUser.getEmail());
        oldUser.setPassword(newUser.getPassword());
        oldUser.setAge(newUser.getAge());
        oldUser.setGender(newUser.getGender());
        oldUser.setPhone(newUser.getPhone());
        oldUser.setState(newUser.getState());
        oldUser.setCity(newUser.getCity());
        oldUser.setQualification(newUser.getQualification());
        oldUser.setDepartment(newUser.getDepartment());
        oldUser.setGraduationYear(newUser.getGraduationYear());
        oldUser.setCgpa(newUser.getCgpa());
        oldUser.setSkills(newUser.getSkills());
        oldUser.setInterestedCategory(newUser.getInterestedCategory());
        oldUser.setPreferredJobLocation(newUser.getPreferredJobLocation());

        return userRepository.save(oldUser);

    }

    // Delete User
    public String deleteUser(Integer id) {

        if (!userRepository.existsById(id)) {
            return "User Not Found";
        }

        userRepository.deleteById(id);

        return "User Deleted Successfully";

    }

    // Get User By Email
    public User getUserByEmail(String email) {

        return userRepository.findByEmail(email).orElse(null);

    }

    // Update Profile
    public User updateProfile(String email, User newUser) {

        User oldUser = userRepository.findByEmail(email).orElse(null);

        if (oldUser == null) {
            return null;
        }

        oldUser.setName(newUser.getName());
        oldUser.setAge(newUser.getAge());
        oldUser.setGender(newUser.getGender());
        oldUser.setPhone(newUser.getPhone());
        oldUser.setState(newUser.getState());
        oldUser.setCity(newUser.getCity());
        oldUser.setQualification(newUser.getQualification());
        oldUser.setDepartment(newUser.getDepartment());
        oldUser.setGraduationYear(newUser.getGraduationYear());
        oldUser.setCgpa(newUser.getCgpa());
        oldUser.setSkills(newUser.getSkills());
        oldUser.setInterestedCategory(newUser.getInterestedCategory());
        oldUser.setPreferredJobLocation(newUser.getPreferredJobLocation());

        // Password empty-aa irundha old password retain pannuvom
        if (newUser.getPassword() != null && !newUser.getPassword().isBlank()) {
            oldUser.setPassword(newUser.getPassword());
        }

        return userRepository.save(oldUser);

    }

}