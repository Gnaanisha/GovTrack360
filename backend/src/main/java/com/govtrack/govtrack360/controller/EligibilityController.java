package com.govtrack.govtrack360.controller;
import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.service.EligibilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/eligibility")
public class EligibilityController {
    @Autowired
    private EligibilityService eligibilityService;
    // Find eligible exams for user
    @GetMapping("/{userId}")
    public List<Exam> getEligibleExams(@PathVariable Integer userId){
        return eligibilityService.findEligibleExams(userId);
    }
}