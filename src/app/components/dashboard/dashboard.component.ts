import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FinanceDataService } from '../../services/finance-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totals = { balance: 0, income: 0, expenses: 0 };
  recentTransactions: any[] = [];

  constructor(private financeService: FinanceDataService) {}

  ngOnInit() {
    this.financeService.transactions$.subscribe(data => {
      this.recentTransactions = data.slice(0, 4); // Show top 4
      const income = data.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
      const expenses = data.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
      this.totals = {
        income,
        expenses,
        balance: income - expenses
      };
    });
  }
}
