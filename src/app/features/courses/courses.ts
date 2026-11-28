import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, signal } from '@angular/core';
import { Course } from '../../shared/models/course.models';
import { COURSES } from '../../shared/data/learning-data';

@Component({
  selector: 'app-courses',
  imports: [CommonModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  @Output() continueLearning = new EventEmitter<void>();
  protected readonly courses = COURSES;
  protected readonly selectedCourse = signal<Course | null>(null);

  protected openCourse(course: Course): void {
    this.selectedCourse.set(course);
  }

  protected closeCourse(): void {
    this.selectedCourse.set(null);
  }
}
