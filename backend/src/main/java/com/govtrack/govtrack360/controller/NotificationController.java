package com.govtrack.govtrack360.controller;

import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notification")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public List<Exam> getNotifications() {

        return notificationService.getNotifications();

    }

}