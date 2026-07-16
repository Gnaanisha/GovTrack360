package com.govtrack.govtrack360.service;
import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.repository.ExamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class ExamService {
    @Autowired
    private ExamRepository examRepository;
    // Add exam
    public Exam addExam(Exam exam){
        return examRepository.save(exam);
    }
    // Get all exams
    public List<Exam> getAllExams(){
        return examRepository.findAll();
    }
    // Get exam by id
    public Exam getExamById(Integer id){
        return examRepository.findById(id).orElse(null);
    }
    // Delete exam
    public String deleteExam(Integer id){
        examRepository.deleteById(id);
        return "Exam deleted successfully";
    }
}