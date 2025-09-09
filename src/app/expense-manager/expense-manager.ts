import { Component, OnInit } from '@angular/core';
import { Expense, ExpenseService } from '../expense.service';
import {DatePipe, DecimalPipe, NgForOf} from '@angular/common';

@Component({
  selector: 'app-expense-manager',
  templateUrl: './expense-manager.html',
  imports: [
    DatePipe,
    DecimalPipe,
    NgForOf
  ],
  styleUrls: ['./expense-manager.css']
})
export class ExpenseManager implements OnInit {
  expenses: Expense[] = [];
  monthlyTotal = 0;

  constructor(private expenseService: ExpenseService) { }

  ngOnInit(): void {
    this.expenses = this.expenseService.getExpenses();
    this.monthlyTotal = this.expenseService.getMonthlyTotal();
  }

  deleteExpense(id: number): void {
    this.expenseService.deleteExpense(id);
    this.expenses = this.expenseService.getExpenses(); // Refresh the list
    this.monthlyTotal = this.expenseService.getMonthlyTotal(); // Update total
  }
}
