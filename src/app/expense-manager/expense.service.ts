import { Injectable } from '@angular/core';

export interface Expense {
  id: number;
  title: string;
  amount: number;
  date: Date;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private expenses: Expense[] = [];
  private nextId = 1;

  constructor() {
    // Optional: Populate with some initial data for testing
    this.expenses.push({ id: this.nextId++, title: 'Groceries', amount: 150, date: new Date() });
    this.expenses.push({ id: this.nextId++, title: 'Dinner', amount: 50, date: new Date() });
  }

  getExpenses(): Expense[] {
    return this.expenses;
  }

  addExpense(expense: Omit<Expense, 'id'>): void {
    const newExpense = { ...expense, id: this.nextId++ };
    this.expenses.push(newExpense);
  }

  updateExpense(updatedExpense: Expense): void {
    const index = this.expenses.findIndex(e => e.id === updatedExpense.id);
    if (index !== -1) {
      this.expenses[index] = updatedExpense;
    }
  }

  deleteExpense(id: number): void {
    this.expenses = this.expenses.filter(e => e.id !== id);
  }

  getMonthlyTotal(): number {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    return this.expenses
      .filter(e => e.date.getMonth() === currentMonth && e.date.getFullYear() === currentYear)
      .reduce((total, expense) => total + expense.amount, 0);
  }
}
