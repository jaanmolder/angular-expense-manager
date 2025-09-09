import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Expense, ExpenseService } from '../expense-manager/expense.service';

@Component({
  selector: 'app-expense-form',
  templateUrl: './expense-form.html',
  imports: [
    ReactiveFormsModule
  ],
  styleUrls: ['./expense-form.css']
})
export class ExpenseForm {
  expenseForm: FormGroup;

  constructor(private fb: FormBuilder, private expenseService: ExpenseService) {
    this.expenseForm = this.fb.group({
      title: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(0.01)]],
      date: ['', Validators.required],
      notes: ['']
    });
  }

  onSubmit(): void {
    if (this.expenseForm.valid) {
      this.expenseService.addExpense(this.expenseForm.value as Omit<Expense, 'id'>);
      this.expenseForm.reset(); // Reset the form after submission
    }
  }
}
