package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/v1/hello")
@CrossOrigin(origins = "http://localhost:4200")
public class HelloController {

    @GetMapping
    public String sayHello() {
        return "Hello from Spring Boot!";
    }
}
