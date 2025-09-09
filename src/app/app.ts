import { Component, signal } from '@angular/core';
import { ExpenseManager} from './expense-manager/expense-manager';
import { ExpenseForm } from './expense-form/expense-form';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ExpenseManager, ExpenseForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-expense-manager');
}
