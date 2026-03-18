import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  showProfileMenu = false;
  profile = {
    name: 'User Name',
    phone: '',
    photoUrl: ''
  };

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('expenseProfile');
      if (saved) {
        this.profile = { ...this.profile, ...JSON.parse(saved) };
      }
    }
  }

  openProfileMenu(event: MouseEvent): void {
    event.preventDefault();
    this.showProfileMenu = true;
  }

  closeProfileMenu(): void {
    this.showProfileMenu = false;
  }

  saveProfile(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('expenseProfile', JSON.stringify(this.profile));
    }
    this.showProfileMenu = false;
  }
}
