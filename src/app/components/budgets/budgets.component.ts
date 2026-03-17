import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Fixes *ngFor and currency pipe
import { FinanceDataService } from '../../services/finance-data.service';

@Component({
  selector: 'app-budgets',
  standalone: true,
  imports: [CommonModule], // Add CommonModule here
  templateUrl: './budgets.component.html',
  styleUrls: ['./budgets.component.css']
})
export class BudgetsComponent implements OnInit {
  budgets: any[] = [];
  totalSpent = 0;
  totalLimit = 0;
  remaining = 0;
  usedPercent = 0;

  constructor(private financeService: FinanceDataService) {}

  ngOnInit(): void {
    // Connect to your service to get budget data
    this.financeService.budgets$.subscribe(data => {
      this.budgets = data;
      this.updateTotals();
    });
  }

  getPercent(spent: number, limit: number): number {
    if (!limit || limit <= 0) return 0;
    return Math.min(100, Math.round((spent / limit) * 100));
  }

  private updateTotals(): void {
    const totals = this.budgets.reduce(
      (acc, item) => {
        acc.spent += item.spent || 0;
        acc.limit += item.limit || 0;
        return acc;
      },
      { spent: 0, limit: 0 }
    );

    this.totalSpent = totals.spent;
    this.totalLimit = totals.limit;
    this.remaining = Math.max(0, this.totalLimit - this.totalSpent);
    this.usedPercent = this.getPercent(this.totalSpent, this.totalLimit);
  }
}
