package com.oxiwall.controller;

import com.oxiwall.entity.ProjectCaseStudy;
import com.oxiwall.entity.ServiceOffering;
import com.oxiwall.repository.ProjectCaseStudyRepository;
import com.oxiwall.repository.ServiceOfferingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class PublicContentController {

    private final ServiceOfferingRepository serviceOfferingRepository;
    private final ProjectCaseStudyRepository projectCaseStudyRepository;

    @GetMapping("/services")
    public List<ServiceOffering> getServices() {
        return serviceOfferingRepository.findAll();
    }

    @GetMapping("/projects")
    public List<ProjectCaseStudy> getProjects() {
        return projectCaseStudyRepository.findAll();
    }
}
