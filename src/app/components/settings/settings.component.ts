import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  profile = {
    name: 'Alex Morgan',
    email: 'alex.morgan@email.com',
    currency: 'USD',
    monthlyLimit: 5000,
    notifications: true,
    theme: 'Light'
  };

  saveMessage = '';

  ngOnInit(): void {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('expenseSettings');
      if (saved) {
        this.profile = { ...this.profile, ...JSON.parse(saved) };
      }
    }
  }

  saveSettings(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('expenseSettings', JSON.stringify(this.profile));
    }
    this.saveMessage = 'Settings saved locally.';
    setTimeout(() => (this.saveMessage = ''), 2500);
  }
}
