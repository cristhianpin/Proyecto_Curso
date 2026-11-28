export interface Course {
  id: number;
  title: string;
  category: string;
  level: string;
  duration: string;
  lessons: number;
  progress: number;
  color: string;
  icon: string;
  description: string;
}

export interface Question {
  question: string;
  options: string[];
  answer: number;
}

export interface CourseQuiz {
  courseId: number;
  title: string;
  description: string;
  questions: Question[];
}
