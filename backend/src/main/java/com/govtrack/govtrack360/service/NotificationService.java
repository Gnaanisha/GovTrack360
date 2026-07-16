package com.govtrack.govtrack360.service;

import com.govtrack.govtrack360.entity.Exam;
import com.govtrack.govtrack360.repository.ExamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private ExamRepository examRepository;

    public List<Exam> getNotifications() {

        return examRepository.findAll();

    }

}