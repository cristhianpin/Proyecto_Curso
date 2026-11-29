import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const SISTEMA_OPERATIVO_REDES: Course = {
  id: 3,
  slug: 'sistema-operativo-redes',
  title: 'Sistema operativo y redes',
  category: 'Asignatura',
  level: 'Inicial',
  duration: '14 h',
  lessons: 18,
  color: 'green',
  icon: 'network',
  description: 'Conoce los sistemas operativos, las redes, sus componentes y su configuración básica.',
  topics: ['Funciones del sistema operativo', 'Administración de archivos y usuarios', 'Dispositivos de red', 'Direcciones IP y conectividad'],
  objectives: ['Configurar opciones básicas del sistema', 'Reconocer componentes de una red local', 'Comprobar y resolver problemas sencillos de conexión'],
};

export const SISTEMA_OPERATIVO_REDES_QUIZ: CourseQuiz = {
  courseId: SISTEMA_OPERATIVO_REDES.id,
  title: SISTEMA_OPERATIVO_REDES.title,
  description: 'Pon a prueba tus conocimientos de sistemas operativos y redes.',
  questions: [
    { question: '¿Cuál es la función principal de un sistema operativo?', options: ['Administrar recursos del equipo', 'Crear una conexión eléctrica', 'Diseñar circuitos', 'Imprimir documentos'], answer: 0 },
    { question: '¿Qué dispositivo conecta diferentes equipos dentro de una red local?', options: ['Switch', 'Escáner', 'Proyector', 'Micrófono'], answer: 0 },
    { question: '¿Qué identifica una dirección IP?', options: ['Un dispositivo dentro de una red', 'El modelo del teclado', 'El tamaño del disco', 'La versión de una aplicación'], answer: 0 },
  ],
};

@Component({
  selector: 'app-sistema-operativo-redes',
  imports: [CourseDetail],
  templateUrl: './sistema-operativo-redes.html',
})
export class SistemaOperativoRedes {
  protected readonly subject = SISTEMA_OPERATIVO_REDES;
}
