import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Course } from '../../shared/models/course.models';
import { COURSES } from '../../shared/data/learning-data';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  @Output() openCourse = new EventEmitter<Course>();
  @Output() viewCourses = new EventEmitter<void>();
  protected readonly courses = COURSES;
}
