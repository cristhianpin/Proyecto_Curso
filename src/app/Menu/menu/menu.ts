import { Component, signal } from '@angular/core';
import { Dashboard } from '../../features/dashboard/dashboard';
import { Courses } from '../../features/courses/courses';
import { Quizzes } from '../../features/quizzes/quizzes';

type View = 'inicio' | 'cursos' | 'cuestionario';

@Component({
  imports: [Dashboard, Courses, Quizzes],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  protected readonly activeView = signal<View>('inicio');

  protected setView(view: View): void {
    this.activeView.set(view);
  }
}
