package com.govtrack.govtrack360.repository;
import com.govtrack.govtrack360.entity.Exam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface ExamRepository extends JpaRepository<Exam, Integer> {
}