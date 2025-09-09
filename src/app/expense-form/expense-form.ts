import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Expense, ExpenseService } from '../expense.service';
import { CommonModule } from '@angular/common';
import { tap } from 'rxjs';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  templateUrl: './expense-form.html',
  imports: [
    ReactiveFormsModule,
    CommonModule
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
      const formValue = { ...this.expenseForm.value };
      formValue.date = new Date(formValue.date);

      this.expenseService.addExpense(formValue as Omit<Expense, 'id'>)
        .pipe(
          tap({
            next: () => this.expenseForm.reset(),
            error: (error) => console.error('Error adding expense:', error)
          })
        )
        .subscribe();
    }
  }
}
