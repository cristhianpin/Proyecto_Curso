import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CourseQuiz } from '../../shared/models/course.models';
import { COURSE_QUIZZES, COURSES } from '../subjects/subject-registry';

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
  protected readonly answers = signal<number[]>([]);
  protected readonly score = signal(0);
  protected readonly finished = signal(false);

  protected selectQuiz(quiz: CourseQuiz): void {
    this.selectedQuiz.set(this.shuffleQuizAnswers(quiz));
    this.restart();
  }

  protected replayQuiz(): void {
    const quiz = this.selectedQuiz();
    if (!quiz) return;
    this.selectedQuiz.set(this.shuffleQuizAnswers(quiz));
    this.restart();
  }

  private shuffleQuizAnswers(quiz: CourseQuiz): CourseQuiz {
    const selectedQuestions = [...quiz.questions];

    for (let index = selectedQuestions.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [selectedQuestions[index], selectedQuestions[randomIndex]] =
        [selectedQuestions[randomIndex], selectedQuestions[index]];
    }

    return {
      ...quiz,
      questions: selectedQuestions.slice(0, 15).map((question) => {
        const shuffled = question.options.map((option, index) => ({
          option,
          isCorrect: index === question.answer,
        }));

        for (let index = shuffled.length - 1; index > 0; index--) {
          const randomIndex = Math.floor(Math.random() * (index + 1));
          [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
        }

        return {
          question: question.question,
          options: shuffled.map((item) => item.option),
          answer: shuffled.findIndex((item) => item.isCorrect),
        };
      }),
    };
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
    const answer = this.selectedAnswer();
    if (!quiz || answer === null) return;

    this.answers.update((answers) => [...answers, answer]);
    if (answer === quiz.questions[this.currentQuestion()].answer) this.score.update((value) => value + 1);

    if (this.currentQuestion() === quiz.questions.length - 1) this.finished.set(true);
    else {
      this.currentQuestion.update((value) => value + 1);
      this.selectedAnswer.set(null);
    }
  }

  protected restart(): void {
    this.currentQuestion.set(0);
    this.selectedAnswer.set(null);
    this.answers.set([]);
    this.score.set(0);
    this.finished.set(false);
  }
}
