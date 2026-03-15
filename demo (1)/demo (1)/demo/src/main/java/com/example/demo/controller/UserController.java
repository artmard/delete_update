package com.example.demo.controller;

import com.example.demo.repository.model.UserEntity;
import com.example.demo.repository.model.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserInfo>> getUsers() {
        List<UserEntity> users = userRepository.findAll();
        List<UserInfo> resultUsers = new ArrayList<>();
        for (UserEntity user : users) {
            resultUsers.add(new UserInfo(
                    user.getId(),
                    user.getFirstName(),
                    user.getLastName()));
        }

        return ResponseEntity.ok(resultUsers);
    }

    @PostMapping("/users")
    public ResponseEntity<UserInfo> createUser(@RequestBody UserInfo userInfo) {
        userRepository.save(new UserEntity(userInfo.getFirstName(), userInfo.getLastName()));
        return ResponseEntity.ok(new UserInfo(userRepository.count()-1, userInfo.getFirstName(), userInfo.getLastName()));

    }

    @DeleteMapping("/users")
    public ResponseEntity<Void> deleteUser() {
        userRepository.deleteAll();
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUserById(@PathVariable("id") Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/users/update-lastnames")
    public ResponseEntity<Void> updateAllLastNames(@RequestBody Map<String, String> request) {
        String newLastName = request.get("lastName");
        List<UserEntity> users = userRepository.findAll();

        for (UserEntity user : users) {
            user.setLastName(newLastName);
            userRepository.save(user);
        }

        return ResponseEntity.ok().build();
    }


    @PutMapping("/users/update-firstnames")
    public ResponseEntity<Void> updateAllFirstNames(@RequestBody Map<String, String> request) {
        String newFirstName = request.get("firstName");
        List<UserEntity> users = userRepository.findAll();

        for (UserEntity user : users) {
            user.setFirstName(newFirstName);
            userRepository.save(user);
        }

        return ResponseEntity.ok().build();
    }


    @DeleteMapping("/users/delete-even")
    public ResponseEntity<Void> deleteUsersWithEvenId() {
        List<UserEntity> users = userRepository.findAll();

        for (UserEntity user : users) {
            if (user.getId() % 2 == 0) {
                userRepository.delete(user);
            }
        }

        return ResponseEntity.ok().build();
    }


}
