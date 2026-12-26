
import { Component, ViewChild } from '@angular/core';

import { Student } from './models/student';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [StudentService]
})
export class App {

  selectedStudent: Student | null = null;

  @ViewChild(StudentList)
  studentList!: StudentList;

  onEditStudent(student: Student): void {
    this.selectedStudent = { ...student };
  }

  refreshStudents(): void {
    this.selectedStudent = null;
    this.studentList.loadStudents();
  }
}
