//components Files

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './setting.html',
  styleUrl: './setting.css'

})
export class Settings {

  // Active Settings Section
  activeSection = 'profile';

  // Admin Profile
  adminName = 'Admin';
  adminEmail = 'admin@gmail.com';

  // Academic Settings
  courses: string[] = [
    'Computer Science',
    'Information Technology',
    'Mechanical Engineering',
    'Civil Engineering'
  ];

  academicYears: string[] = [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year'
  ];

  // Notifications
  notifications = {
    registration: true,
    updates: true,
    deletion: false
  };

  // Success Message
  successMessage = '';

  // Save Profile
  saveProfile(): void {
    this.successMessage = 'Profile changes saved successfully!';

    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }

  // Add Course
  addCourse(course: string): void {
    const newCourse = course.trim();

    if (!newCourse) {
      return;
    }

    if (this.courses.some(c => c.toLowerCase() === newCourse.toLowerCase())) {
      return;
    }

    this.courses.push(newCourse);
  }

  // Remove Course
  removeCourse(course: string): void {
    this.courses = this.courses.filter(c => c !== course);
  }

  // Add Academic Year
  addYear(year: string): void {
    const newYear = year.trim();

    if (!newYear) {
      return;
    }

    if (this.academicYears.some(y => y.toLowerCase() === newYear.toLowerCase())) {
      return;
    }

    this.academicYears.push(newYear);
  }

  // Remove Academic Year
  removeYear(year: string): void {
    this.academicYears = this.academicYears.filter(y => y !== year);
  }

}
