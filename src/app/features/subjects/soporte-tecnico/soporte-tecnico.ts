import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const SOPORTE_TECNICO: Course = {
  id: 2,
  slug: 'soporte-tecnico',
  title: 'Soporte técnico',
  category: 'Asignatura',
  level: 'Inicial',
  duration: '12 h',
  lessons: 16,
  color: 'orange',
  icon: 'support',
  description: 'Desarrolla habilidades para diagnosticar problemas y brindar soporte a usuarios y equipos.',
  topics: ['Componentes de hardware', 'Mantenimiento preventivo', 'Diagnóstico de fallas', 'Atención y documentación de incidentes'],
  objectives: ['Identificar problemas comunes en equipos', 'Aplicar procedimientos seguros de mantenimiento', 'Orientar a usuarios con claridad'],
};

export const SOPORTE_TECNICO_QUIZ: CourseQuiz = {
  courseId: SOPORTE_TECNICO.id,
  title: SOPORTE_TECNICO.title,
  description: 'Comprueba tus conocimientos de diagnóstico y atención técnica.',
  questions: [
    { question: '¿Cuál es un primer paso recomendado al atender una falla?', options: ['Identificar y recopilar información del problema', 'Reemplazar todos los componentes', 'Formatear el equipo', 'Ignorar los mensajes de error'], answer: 0 },
    { question: '¿Qué herramienta ayuda a identificar componentes de hardware?', options: ['Administrador de dispositivos', 'Procesador de texto', 'Navegador web', 'Papelera de reciclaje'], answer: 0 },
    { question: '¿Qué se debe hacer antes de intervenir un equipo?', options: ['Seguir medidas de seguridad y respaldar datos si aplica', 'Desconectar la pantalla únicamente', 'Eliminar los archivos del usuario', 'Desactivar toda protección'], answer: 0 },
  ],
};

@Component({
  selector: 'app-soporte-tecnico',
  imports: [CourseDetail],
  templateUrl: './soporte-tecnico.html',
})
export class SoporteTecnico {
  protected readonly subject = SOPORTE_TECNICO;
}
