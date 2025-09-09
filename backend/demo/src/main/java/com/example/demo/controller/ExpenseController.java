package com.example.demo.controller;

import com.example.demo.model.Expense;
import com.example.demo.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/v1/expenses")
@CrossOrigin(origins = "http://localhost:4200")
public class ExpenseController {

  @Autowired
  private ExpenseRepository expenseRepository;

  // GET /expenses
  @GetMapping
  public List<Expense> getAllExpenses() {
    return expenseRepository.findAll();
  }

  // POST /expenses
  @PostMapping
  public Expense addExpense(@RequestBody Expense expense) {
    return expenseRepository.save(expense);
  }

  // GET /expenses/{id}
  @GetMapping("/{id}")
  public ResponseEntity<Expense> getExpenseById(@PathVariable Long id) {
    return expenseRepository.findById(id)
      .map(ResponseEntity::ok)
      .orElseGet(() -> ResponseEntity.notFound().build());
  }

  // PUT /expenses/{id}
  @PutMapping("/{id}")
  public ResponseEntity<Expense> updateExpense(@PathVariable Long id, @RequestBody Expense updatedExpense) {
    return expenseRepository.findById(id)
      .map(existingExpense -> {
        existingExpense.setTitle(updatedExpense.getTitle());
        existingExpense.setAmount(updatedExpense.getAmount());
        existingExpense.setDate(updatedExpense.getDate());
        existingExpense.setNotes(updatedExpense.getNotes());
        return ResponseEntity.ok(expenseRepository.save(existingExpense));
      })
      .orElseGet(() -> ResponseEntity.notFound().build());
  }

  // DELETE /expenses/{id}
  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteExpense(@PathVariable Long id) {
    return expenseRepository.findById(id)
      .map(expense -> {
        expenseRepository.delete(expense);
        return ResponseEntity.ok().build();
      })
      .orElseGet(() -> ResponseEntity.notFound().build());
  }
}
