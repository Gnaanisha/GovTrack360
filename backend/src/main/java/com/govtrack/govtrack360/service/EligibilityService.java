package com.govtrack.govtrack360.service;
import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.entity.User;
import com.govtrack.govtrack360.repository.ExamRepository;
import com.govtrack.govtrack360.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
@Service
public class EligibilityService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ExamRepository examRepository;
    public List<Exam> findEligibleExams(Integer userId){
        User user = userRepository.findById(userId).orElse(null);
        List<Exam> eligibleExams = new ArrayList<>();
        if(user == null){
            return eligibleExams;
        }
        List<Exam> exams = examRepository.findAll();
        for(Exam exam : exams){
            boolean ageCheck = user.getAge() >= exam.getMinimumAge() &&user.getAge() <= exam.getMaximumAge();
            boolean cgpaCheck=user.getCgpa()>=exam.getMinimumCgpa();
            boolean qualificationCheck=exam.getQualification().equalsIgnoreCase("Any Degree") ||exam.getQualification().equalsIgnoreCase(user.getQualification());
            boolean departmentCheck =
                    exam.getEligibleDepartments().equalsIgnoreCase("All Departments")
                            || exam.getEligibleDepartments().equalsIgnoreCase(user.getDepartment());
            if(ageCheck && cgpaCheck && qualificationCheck && departmentCheck){eligibleExams.add(exam);
            }
        }
        return eligibleExams;
    }
}