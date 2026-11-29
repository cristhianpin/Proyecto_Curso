import { Course, CourseQuiz } from '../../shared/models/course.models';
import { APLICACIONES_OFIMATICAS, APLICACIONES_OFIMATICAS_QUIZ } from './aplicaciones-ofimaticas/aplicaciones-ofimaticas';
import { DISENO_WEB, DISENO_WEB_QUIZ } from './diseno-web/diseno-web';
import { PROGRAMACION, PROGRAMACION_QUIZ } from './programacion/programacion';
import { SISTEMA_OPERATIVO_REDES, SISTEMA_OPERATIVO_REDES_QUIZ } from './sistema-operativo-redes/sistema-operativo-redes';
import { SOPORTE_TECNICO, SOPORTE_TECNICO_QUIZ } from './soporte-tecnico/soporte-tecnico';

export const COURSES: Course[] = [
  PROGRAMACION,
  SOPORTE_TECNICO,
  SISTEMA_OPERATIVO_REDES,
  DISENO_WEB,
  APLICACIONES_OFIMATICAS,
];

export const COURSE_QUIZZES: CourseQuiz[] = [
  PROGRAMACION_QUIZ,
  SOPORTE_TECNICO_QUIZ,
  SISTEMA_OPERATIVO_REDES_QUIZ,
  DISENO_WEB_QUIZ,
  APLICACIONES_OFIMATICAS_QUIZ,
];
