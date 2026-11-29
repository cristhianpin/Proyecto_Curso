import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const APLICACIONES_OFIMATICAS: Course = {
  id: 5,
  slug: 'aplicaciones-ofimaticas',
  title: 'Aplicaciones ofimáticas',
  category: 'Asignatura',
  level: 'Inicial',
  duration: '10 h',
  lessons: 15,
  color: 'orange',
  icon: 'office',
  description: 'Utiliza herramientas ofimáticas para crear documentos, hojas de cálculo y presentaciones.',
  topics: ['Edición y formato de documentos', 'Fórmulas y tablas', 'Organización de datos', 'Diseño de presentaciones'],
  objectives: ['Crear documentos con formato profesional', 'Organizar información en hojas de cálculo', 'Comunicar ideas mediante presentaciones'],
};

export const APLICACIONES_OFIMATICAS_QUIZ: CourseQuiz = {
  courseId: APLICACIONES_OFIMATICAS.id,
  title: APLICACIONES_OFIMATICAS.title,
  description: 'Evalúa el uso de documentos, hojas de cálculo y presentaciones.',
  questions: [
    { question: '¿Qué aplicación es más adecuada para organizar datos en filas y columnas?', options: ['Hoja de cálculo', 'Editor de imágenes', 'Reproductor multimedia', 'Navegador'], answer: 0 },
    { question: '¿Qué herramienta permite aplicar el mismo formato a títulos de un documento?', options: ['Estilos', 'Papelera', 'Historial', 'Zoom'], answer: 0 },
    { question: '¿Qué elemento se utiliza para explicar ideas visualmente en una presentación?', options: ['Diapositiva', 'Celda', 'Carpeta', 'Párrafo'], answer: 0 },
  ],
};

@Component({
  selector: 'app-aplicaciones-ofimaticas',
  imports: [CourseDetail],
  templateUrl: './aplicaciones-ofimaticas.html',
})
export class AplicacionesOfimaticas {
  protected readonly subject = APLICACIONES_OFIMATICAS;
}
