package com.example.demo.repository;

import com.example.demo.model.Expense; // Add this line

import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
}
