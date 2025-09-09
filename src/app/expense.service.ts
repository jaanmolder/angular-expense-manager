import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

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
  private apiUrl = 'http://localhost:8080/api/v1/expenses';
  expenses = signal<Expense[]>([]);

  constructor(private http: HttpClient) {
    this.fetchExpenses().subscribe({
      next: (data) => this.expenses.set(data),
      error: (err) => console.error('Failed to fetch expenses:', err)
    });
  }

  fetchExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl)
      .pipe(
        map(expenses => expenses.map(expense => {
          return {
            ...expense,
            date: new Date(expense.date)
          };
        }))
      );
  }

  addExpense(expense: Omit<Expense, 'id'>): Observable<Expense> {
    return this.http.post<Expense>(this.apiUrl, expense);
  }

  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
