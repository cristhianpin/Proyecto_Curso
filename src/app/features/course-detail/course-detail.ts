import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Course } from '../../shared/models/course.models';

@Component({
  selector: 'app-course-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.css',
})
export class CourseDetail {
  @Input({ required: true }) subject!: Course;

  constructor(private readonly router: Router) {}

  protected backToCourses(): void {
    void this.router.navigate(['/'], { queryParams: { view: 'cursos' } });
  }
}
