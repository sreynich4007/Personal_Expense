import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  profile = {
    name: 'Alex Morgan',
    email: 'alex.morgan@email.com',
    currency: 'USD',
    monthlyLimit: 5000,
    notifications: true,
    theme: 'Light'
  };

  saveMessage = '';

  saveSettings(): void {
    this.saveMessage = 'Settings saved locally.';
    setTimeout(() => (this.saveMessage = ''), 2500);
  }
}
