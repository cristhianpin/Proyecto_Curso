import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Dashboard } from '../../features/dashboard/dashboard';
import { Courses } from '../../features/courses/courses';
import { Quizzes } from '../../features/quizzes/quizzes';
import { Course } from '../../shared/models/course.models';

type View = 'inicio' | 'cursos' | 'cuestionario';

@Component({
  imports: [Dashboard, Courses, Quizzes],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  protected readonly activeView = signal<View>('inicio');

  constructor(
    private readonly router: Router,
    route: ActivatedRoute,
  ) {
    if (route.snapshot.queryParamMap.get('view') === 'cursos') {
      this.activeView.set('cursos');
    }
  }

  protected setView(view: View): void {
    this.activeView.set(view);
  }

  protected openCourse(course: Course): void {
    void this.router.navigate(['/asignaturas', course.slug]);
  }
}
