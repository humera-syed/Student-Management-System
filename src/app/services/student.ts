//service file
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Student record interface
export interface StudentRecord {
  student_id: number;
  name: string;
  email: string;
  Phone: string;
  course: string;
  year: string;
  created_at: string;

  // Additional student details
  date_of_birth: string | null;
  address: string | null;
  scholarship_name: string | null;
  total_marks: number | null;
  result: string | null;
}

// GET all students response
export interface StudentResponse {
  message: string;
  data: StudentRecord[];
}

// ADD student response
export interface AddStudentResponse {
  message: string;
  studentId: number;
}

// New student data
export interface NewStudent {
  name: string;
  email: string;
  phone: string;
  course: string;
  year: string;
  //extra fields
   date_of_birth: string;
  address: string;
  scholarship_name: string;
  total_marks: number | null;
  result: string;
}

@Injectable({
  providedIn: 'root'
})
export class Student {

  private apiUrl = 'http://localhost:3000/api/students';

  constructor(private http: HttpClient) {}

  // GET all students
  getAllStudents(): Observable<StudentResponse> {
    return this.http.get<StudentResponse>(this.apiUrl);
  }

  // GET student by unique ID
  getStudentById(id: number): Observable<StudentRecord> {
    return this.http.get<StudentRecord>(`${this.apiUrl}/${id}`);
  }

  // POST add new student
  addStudent(student: NewStudent): Observable<AddStudentResponse> {
    return this.http.post<AddStudentResponse>(this.apiUrl, student);
  }

  // PUT update student
  updateStudent(id: number, student: NewStudent): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(
      `${this.apiUrl}/${id}`,
      student
    );
  }

  // DELETE student
  deleteStudent(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/${id}`
    );
  }
}
