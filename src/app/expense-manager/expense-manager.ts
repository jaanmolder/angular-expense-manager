import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../expense.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-expense-manager',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-manager.html',
  styleUrls: ['./expense-manager.css']
})
export class ExpenseManager implements OnInit {

  constructor(public expenseService: ExpenseService) { }

  ngOnInit(): void {
    //
  }

  deleteExpense(id: number): void {
    this.expenseService.deleteExpense(id).subscribe({
      next: () => this.expenseService.fetchExpenses().subscribe({
        next: (data) => this.expenseService.expenses.set(data),
        error: (err) => console.error(err)
      }),
      error: (error) => console.error('Error deleting expense:', error)
    });
  }
}
