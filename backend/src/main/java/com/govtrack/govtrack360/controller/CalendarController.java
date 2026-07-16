package com.govtrack.govtrack360.controller;

import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.service.CalendarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/calendar")
@CrossOrigin(origins = "*")
public class CalendarController {

    @Autowired
    private CalendarService calendarService;

    @GetMapping
    public List<Exam> getCalendar() {
        return calendarService.getExamCalendar();
    }

}