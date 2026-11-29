import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from '../../shared/models/course.models';
import { COURSES } from '../subjects/subject-registry';

@Component({
  selector: 'app-courses',
  imports: [CommonModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  protected readonly courses = COURSES;

  constructor(private readonly router: Router) {}

  protected openCourse(course: Course): void {
    void this.router.navigate(['/asignaturas', course.slug]);
  }
}
