import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/shared/sidebar/sidebar.component'; // Verify path

@Component({
  selector: 'app-root',
  standalone: true, // This is likely true
  imports: [RouterOutlet, SidebarComponent], // Add SidebarComponent here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { }