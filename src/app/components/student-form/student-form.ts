
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {

  @Input() selectedStudent: Student | null = null;

  @Output() studentAdded = new EventEmitter<void>();

  studentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService
  ) {
    this.studentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1), Validators.max(100)]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedStudent'] && this.selectedStudent) {
      this.studentForm.patchValue(this.selectedStudent);
    }
  }

  onSubmit(): void {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const studentData = {
      ...this.studentForm.value,
      age: Number(this.studentForm.value.age)
    };

    if (this.selectedStudent) {

      this.studentService.updateStudent(
        this.selectedStudent.id,
        studentData
      ).subscribe({
        next: () => {
          alert('Student updated successfully!');
          this.studentForm.reset();
          this.studentAdded.emit();
        },
        error: (error) => {
          console.error(error);
          alert('Error updating student!');
        }
      });

    } else {

      this.studentService.addStudent(studentData).subscribe({
        next: () => {
          alert('Student added successfully!');
          this.studentForm.reset();
          this.studentAdded.emit();
        },
        error: (error) => {
          console.error(error);
          alert('Error adding student!');
        }
      });
    }
  }
}
