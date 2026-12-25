import {
  Component,
  EventEmitter,
  OnInit,
  Output
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  @Output() editStudent = new EventEmitter<Student>();

  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchText = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
    this.searchStudents();
  }

  searchStudents(): void {
    if (!this.searchText.trim()) {
      this.filteredStudents = [...this.students];
    } else {
      this.filteredStudents =
        this.studentService.searchStudents(this.searchText);
    }
  }

  onEdit(student: Student): void {
    this.editStudent.emit(student);
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
      this.loadStudents();
    }
  }
}