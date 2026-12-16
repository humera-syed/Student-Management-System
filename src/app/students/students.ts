
//student/setudent.ts
//Componenets Files


import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentRecord, NewStudent } from '../services/student';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {

  constructor(
    private studentService: Student,
    private cdr: ChangeDetectorRef
  ) {}

  searchText: string = '';
  selectedCourse: string = 'All';
  selectedYear: string = 'All';

  students: StudentRecord[] = [];

  loading: boolean = false;
  saving: boolean = false;
  deleting: boolean = false;

  errorMessage: string = '';
  successMessage: string = '';

  // Add / Edit modal
  showAddForm: boolean = false;
  isEditMode: boolean = false;
  selectedStudentId: number | null = null;

  // Delete confirmation modal
  showDeleteModal: boolean = false;
  studentToDelete: StudentRecord | null = null;

  // View Student Details modal
  showViewModal: boolean = false;
  selectedStudent: StudentRecord | null = null;
  viewLoading: boolean = false;

  // Student form data
  newStudent: NewStudent = {
  name: '',
  email: '',
  phone: '',
  course: '',
  year: '',
  date_of_birth: '',
  address: '',
  scholarship_name: '',
  total_marks: null,
  result: ''
  };

  ngOnInit(): void {
    this.loadStudents();
  }

  // GET all students
  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.cdr.detectChanges();

    this.studentService.getAllStudents().subscribe({
      next: (response) => {
        this.students = response.data || [];
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching students:', error);
        this.errorMessage = 'Unable to load students. Please try again.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

  // Search and filter
  get filteredStudents() {
    const search = this.searchText.toLowerCase().trim();

    return this.students.filter(student => {
      const matchesSearch =
        student.name.toLowerCase().includes(search) ||
        String(student.student_id).toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search);

      const matchesCourse =
        this.selectedCourse === 'All' ||
        student.course === this.selectedCourse;

      const matchesYear =
        this.selectedYear === 'All' ||
        student.year === this.selectedYear;

      return matchesSearch && matchesCourse && matchesYear;
    });
  }

  // Reset form
  resetForm(): void {
    this.newStudent = {
      name: '',
      email: '',
      phone: '',
      course: '',
      year: '',
      date_of_birth: '',
    address: '',
    scholarship_name: '',
    total_marks: null,
    result: ''
    };

    this.isEditMode = false;
    this.selectedStudentId = null;
  }

  // Open Add Student modal
  openAddStudentForm(): void {
    this.resetForm();
    this.successMessage = '';
    this.errorMessage = '';
    this.showAddForm = true;
  }

  // Close Add / Edit modal
  closeAddStudentForm(): void {
    this.showAddForm = false;
    this.resetForm();
    this.errorMessage = '';
  }

  // EDIT student
  editStudent(student: StudentRecord): void {
    this.resetForm();

    this.isEditMode = true;
    this.selectedStudentId = student.student_id;

    this.newStudent = {
      name: student.name,
      email: student.email,
      phone: student.Phone,
      course: student.course,
      year: student.year,
      date_of_birth: student.date_of_birth || '',
    address: student.address || '',
    scholarship_name: student.scholarship_name || '',
    total_marks: student.total_marks,
    result: student.result || ''
    };

    this.errorMessage = '';
    this.successMessage = '';
    this.showAddForm = true;
  }

  // ADD / UPDATE student
  submitStudent(): void {
    if (this.saving) return;

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isEditMode && this.selectedStudentId !== null) {

      // UPDATE API
      this.studentService.updateStudent(
        this.selectedStudentId,
        this.newStudent
      ).subscribe({
        next: (response) => {

          this.saving = false;
          this.closeAddStudentForm();

          this.successMessage = response.message;

          this.cdr.detectChanges();

          this.loadStudents();

          setTimeout(() => {
            this.successMessage = '';
            this.cdr.detectChanges();
          }, 3000);

        },
        error: (error) => {
          console.error('Error updating student:', error);
          this.saving = false;
          this.errorMessage =
            error.error?.message || 'Unable to update student.';

          this.cdr.detectChanges();
        }
      });

    } else {

      // ADD API
      this.studentService.addStudent(this.newStudent).subscribe({
        next: (response) => {

          this.saving = false;
          this.closeAddStudentForm();

          this.successMessage = response.message;

          this.cdr.detectChanges();

          this.loadStudents();

          setTimeout(() => {
            this.successMessage = '';
            this.cdr.detectChanges();
          }, 3000);

        },
        error: (error) => {
          console.error('Error adding student:', error);
          this.saving = false;
          this.errorMessage =
            error.error?.message || 'Unable to add student.';

          this.cdr.detectChanges();
        }
      });

    }
  }

  // VIEW student details by unique ID
  viewStudent(id: number): void {

    this.selectedStudent = null;
    this.showViewModal = true;
    this.viewLoading = true;
    this.errorMessage = '';

    this.studentService.getStudentById(id).subscribe({

      next: (student) => {

        this.selectedStudent = student;
        this.viewLoading = false;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error fetching student details:', error);

        this.viewLoading = false;
        this.errorMessage =
          error.error?.message || 'Unable to load student details.';

        this.cdr.detectChanges();

      }

    });
  }

  // Close View Student modal
  closeViewModal(): void {

    this.showViewModal = false;
    this.selectedStudent = null;
    this.errorMessage = '';

  }

  // Open Delete confirmation modal
  deleteStudent(student: StudentRecord): void {
    this.studentToDelete = student;
    this.errorMessage = '';
    this.successMessage = '';
    this.showDeleteModal = true;
  }

  // Close Delete confirmation modal
  closeDeleteModal(): void {
    if (this.deleting) return;

    this.showDeleteModal = false;
    this.studentToDelete = null;
  }

  // Confirm and DELETE student
  confirmDelete(): void {
    if (!this.studentToDelete || this.deleting) {
      return;
    }

    const studentId = this.studentToDelete.student_id;

    this.deleting = true;
    this.errorMessage = '';

    this.studentService.deleteStudent(studentId).subscribe({
      next: (response) => {

        this.deleting = false;
        this.closeDeleteModal();

        this.successMessage = response.message;

        this.cdr.detectChanges();

        this.loadStudents();

        setTimeout(() => {
          this.successMessage = '';
          this.cdr.detectChanges();
        }, 3000);

      },
      error: (error) => {
        console.error('Error deleting student:', error);

        this.deleting = false;
        this.errorMessage =
          error.error?.message || 'Unable to delete student.';

        this.cdr.detectChanges();
      }
    });
  }

}
