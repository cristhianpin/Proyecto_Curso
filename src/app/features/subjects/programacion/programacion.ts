import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const PROGRAMACION: Course = {
  id: 1,
  slug: 'programacion',
  title: 'Programación',
  category: 'Asignatura',
  level: 'Inicial',
  duration: '16 h',
  lessons: 20,
  color: 'violet',
  icon: 'code',
  description: 'Aprende fundamentos de programación, algoritmos, variables y estructuras de control.',
  topics: ['Algoritmos y lógica', 'Variables y tipos de datos', 'Condicionales y ciclos', 'Funciones y depuración'],
  objectives: ['Diseñar soluciones paso a paso', 'Escribir programas sencillos', 'Identificar y corregir errores básicos'],
};

export const PROGRAMACION_QUIZ: CourseQuiz = {
  courseId: PROGRAMACION.id,
  title: PROGRAMACION.title,
  description: 'Evalúa tus conocimientos de algoritmos y fundamentos de programación.',
  questions: [
    { question: '¿Qué es un algoritmo?', options: ['Una secuencia de pasos para resolver un problema', 'Un tipo de monitor', 'Un sistema operativo', 'Un lenguaje de marcado'], answer: 0 },
    { question: '¿Qué estructura permite ejecutar instrucciones según una condición?', options: ['Condicional', 'Comentario', 'Variable', 'Cadena'], answer: 0 },
    { question: '¿Para qué se utiliza una variable?', options: ['Guardar un valor', 'Apagar el equipo', 'Conectar una red', 'Diseñar una página'], answer: 0 },
  ],
};

@Component({
  selector: 'app-programacion',
  imports: [CourseDetail],
  templateUrl: './programacion.html',
})
export class Programacion {
  protected readonly subject = PROGRAMACION;
}
