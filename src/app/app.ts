

import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { Students } from './students/students';
import { Settings } from './setting_Section/setting';
@Component({
  imports: [Students,Settings],
  // imports: [RouterOutlet, Students,Settings],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  
})


export class App {

  protected readonly title = signal('Student_management');

  // Sidebar visibility
  sidebarOpen: boolean = true;

  // Current page
  currentPage: string = 'dashboard';

  // Toggle sidebar
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  // Navigate between pages
  navigateTo(page: string) {
    this.currentPage = page;
  }

}
