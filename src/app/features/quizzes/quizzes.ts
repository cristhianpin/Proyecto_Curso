import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CourseQuiz } from '../../shared/models/course.models';
import { COURSE_QUIZZES, COURSES } from '../../shared/data/learning-data';

@Component({
  selector: 'app-quizzes',
  imports: [CommonModule],
  templateUrl: './quizzes.html',
  styleUrl: './quizzes.css',
})
export class Quizzes {
  protected readonly courses = COURSES;
  protected readonly courseQuizzes = COURSE_QUIZZES;
  protected readonly selectedQuiz = signal<CourseQuiz | null>(null);
  protected readonly currentQuestion = signal(0);
  protected readonly selectedAnswer = signal<number | null>(null);
  protected readonly score = signal(0);
  protected readonly finished = signal(false);

  protected selectQuiz(quiz: CourseQuiz): void {
    this.selectedQuiz.set(quiz);
    this.restart();
  }

  protected back(): void {
    this.selectedQuiz.set(null);
    this.restart();
  }

  protected selectAnswer(index: number): void {
    if (!this.finished()) this.selectedAnswer.set(index);
  }

  protected next(): void {
    const quiz = this.selectedQuiz();
    if (!quiz || this.selectedAnswer() === null) return;
    if (this.selectedAnswer() === quiz.questions[this.currentQuestion()].answer) this.score.update((value) => value + 1);
    if (this.currentQuestion() === quiz.questions.length - 1) this.finished.set(true);
    else {
      this.currentQuestion.update((value) => value + 1);
      this.selectedAnswer.set(null);
    }
  }

  protected restart(): void {
    this.currentQuestion.set(0);
    this.selectedAnswer.set(null);
    this.score.set(0);
    this.finished.set(false);
  }
}
