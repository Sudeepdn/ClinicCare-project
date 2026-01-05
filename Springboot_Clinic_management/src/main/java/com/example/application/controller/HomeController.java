package com.example.application.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.application.model.ClinicInfo;

@RestController
@RequestMapping("/api/home")
@CrossOrigin(origins = "http://localhost:5173")
public class HomeController {

    @GetMapping
    public ClinicInfo getClinicInfo() {
        return new ClinicInfo(
                "ClinicCare",
                "Your Health, Our Priority",
                "ClinicCare helps patients book appointments easily, doctors manage schedules, and admins track operations efficiently."
        );
    }
}
