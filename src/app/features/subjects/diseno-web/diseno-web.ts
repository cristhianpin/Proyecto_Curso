import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const DISENO_WEB: Course = {
  id: 4,
  slug: 'diseno-web',
  title: 'Diseño web',
  category: 'Asignatura',
  level: 'Inicial',
  duration: '14 h',
  lessons: 18,
  color: 'violet',
  icon: 'web',
  description: 'Aprende a estructurar y diseñar páginas web accesibles y adaptables.',
  topics: ['Estructura HTML', 'Estilos con CSS', 'Diseño adaptable', 'Accesibilidad y publicación web'],
  objectives: ['Crear páginas con una estructura clara', 'Aplicar estilos visuales coherentes', 'Adaptar una página a distintos dispositivos'],
};

export const DISENO_WEB_QUIZ: CourseQuiz = {
  courseId: DISENO_WEB.id,
  title: DISENO_WEB.title,
  description: 'Repasa estructura, estilos y buenas prácticas para la web.',
  questions: [
    { question: '¿Qué tecnología define la estructura de una página web?', options: ['HTML', 'CSS', 'SQL', 'FTP'], answer: 0 },
    { question: '¿Qué tecnología se usa principalmente para aplicar estilos visuales?', options: ['CSS', 'DNS', 'HTTP', 'BIOS'], answer: 0 },
    { question: '¿Qué significa que un diseño web sea adaptable?', options: ['Se ajusta a distintos tamaños de pantalla', 'Solo funciona sin internet', 'Tiene más animaciones', 'Usa una sola imagen'], answer: 0 },
  ],
};

@Component({
  selector: 'app-diseno-web',
  imports: [CourseDetail],
  templateUrl: './diseno-web.html',
})
export class DisenoWeb {
  protected readonly subject = DISENO_WEB;
}
