import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FinanceDataService {
  // Mock data based on your screenshots
  private transactions = new BehaviorSubject<any[]>([
    { date: 'Oct 12, 2023', description: 'Whole Foods Market', category: 'Groceries', amount: -150.00, type: 'expense' },
    { date: 'Oct 11, 2023', description: 'Tech Corp Inc.', category: 'Salary', amount: 4000.00, type: 'income' },
    { date: 'Oct 10, 2023', description: 'Pacific Gas & Electric', category: 'Utilities', amount: -85.00, type: 'expense' },
    { date: 'Oct 09, 2023', description: 'Starbucks', category: 'Dining', amount: -4.50, type: 'expense' },
    { date: 'Oct 08, 2023', description: 'Shell Station', category: 'Transport', amount: -40.00, type: 'expense' }
  ]);

  private budgets = new BehaviorSubject<any[]>([
    { category: 'Groceries', spent: 400, limit: 500, color: '#f59e0b' },
    { category: 'Rent & Utilities', spent: 2000, limit: 2000, color: '#10b981' },
    { category: 'Dining Out', spent: 150, limit: 400, color: '#8b5cf6' },
    { category: 'Transportation', spent: 120, limit: 300, color: '#3b82f6' },
    { category: 'Entertainment', spent: 280, limit: 300, color: '#ef4444' },
    { category: 'Travel', spent: 50, limit: 800, color: '#06b6d4' }
  ]);

  transactions$ = this.transactions.asObservable();
  budgets$ = this.budgets.asObservable();

  addTransaction(data: any) {
    const current = this.transactions.value;
    this.transactions.next([data, ...current]);

    // If it's an expense, try to update matching budget category
    if (data.amount < 0) {
      const updated = this.budgets.value.map(b => {
        if (b.category?.toLowerCase() === data.category?.toLowerCase()) {
          return { ...b, spent: (b.spent || 0) + Math.abs(data.amount) };
        }
        return b;
      });
      this.budgets.next(updated);
    }
  }

  addBudget(budget: { category: string; spent: number; limit: number; color: string }) {
    const current = this.budgets.value;
    this.budgets.next([budget, ...current]);
  }

  getTotals() {
    return { balance: 12450, income: 4500, expenses: 3200 };
  }
}
