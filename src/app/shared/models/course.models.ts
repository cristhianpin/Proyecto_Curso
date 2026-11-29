export interface Course {
  id: number;
  slug: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  lessons: number;
  color: string;
  icon: string;
  description: string;
  topics: string[];
  objectives: string[];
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
