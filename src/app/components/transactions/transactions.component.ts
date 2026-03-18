import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FinanceDataService } from '../../services/finance-data.service';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {
  // 1. Define the property the HTML is looking for
  allTransactions: any[] = [];
  categories = ['Groceries', 'Salary', 'Utilities', 'Dining', 'Transport', 'Entertainment'];
  form = {
    type: 'expense',
    amount: null as number | null,
    description: '',
    category: '',
    date: ''
  };

  constructor(private financeService: FinanceDataService) {}

  // 2. Add the missing ngOnInit function
  ngOnInit(): void {
    this.financeService.transactions$.subscribe(data => {
      this.allTransactions = data;
    });
  }

  setType(type: 'expense' | 'income'): void {
    this.form.type = type;
  }

  saveTransaction(): void {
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
  }

  exportCsv(): void {
    if (!this.allTransactions.length) return;
    const rows = [
      ['Date', 'Description', 'Category', 'Amount'],
      ...this.allTransactions.map(t => [t.date, t.description, t.category, t.amount])
    ];
    const csvContent = rows.map(r => r.map(String).map(v => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transactions.csv';
    link.click();
    URL.revokeObjectURL(url);
  }
}
