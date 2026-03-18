import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FinanceDataService } from '../../services/finance-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totals = { balance: 0, income: 0, expenses: 0 };
  recentTransactions: any[] = [];
  allTransactions: any[] = [];
  searchTerm = '';
  showAddPanel = false;
  categories = ['Groceries', 'Salary', 'Utilities', 'Dining', 'Transport', 'Entertainment'];
  form = {
    type: 'expense',
    amount: null as number | null,
    description: '',
    category: '',
    date: ''
  };

  constructor(private financeService: FinanceDataService) {}

  ngOnInit() {
    this.financeService.transactions$.subscribe(data => {
      this.allTransactions = data;
      this.applySearch();
      const income = data.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
      const expenses = data.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
      this.totals = {
        income,
        expenses,
        balance: income - expenses
      };
    });
  }

  updateSearch(value: string): void {
    this.searchTerm = value;
    this.applySearch();
  }

  private applySearch(): void {
    const filtered = this.searchTerm
      ? this.allTransactions.filter(t =>
          `${t.description} ${t.category}`.toLowerCase().includes(this.searchTerm.toLowerCase())
        )
      : this.allTransactions;
    this.recentTransactions = filtered.slice(0, 4);
  }

  toggleAddPanel(): void {
    this.showAddPanel = !this.showAddPanel;
  }

  setType(type: 'expense' | 'income'): void {
    this.form.type = type;
  }

  addTransaction(): void {
    if (!this.form.amount || !this.form.category || !this.form.date) return;
    const signedAmount = this.form.type === 'expense' ? -Math.abs(this.form.amount) : Math.abs(this.form.amount);
    const formattedDate = new Date(this.form.date).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });

    this.financeService.addTransaction({
      date: formattedDate,
      description: this.form.description || this.form.category,
      category: this.form.category,
      amount: signedAmount,
      type: this.form.type
    });

    this.form = { type: this.form.type, amount: null, description: '', category: '', date: '' };
    this.showAddPanel = false;
  }
}
