package com.govtrack.govtrack360.controller;

import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/exam")
public class ExamController {

    @Autowired
    private ExamService examService;

    // Add Exam
    @PostMapping("/add")
    public Exam addExam(@RequestBody Exam exam) {
        return examService.addExam(exam);
    }

    // Get All Exams
    @GetMapping("/all")
    public List<Exam> getAllExams() {
        return examService.getAllExams();
    }

    // Get Exam By Id
    @GetMapping("/{id}")
    public Exam getExamById(@PathVariable Integer id) {
        return examService.getExamById(id);
    }

    // Delete Exam
    @DeleteMapping("/delete/{id}")
    public String deleteExam(@PathVariable Integer id) {
        return examService.deleteExam(id);
    }

}