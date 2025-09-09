import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExpenseManager} from './expense-manager/expense-manager';
import { ExpenseForm } from './expense-form/expense-form';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ExpenseManager, ExpenseForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-expense-manager');
}
