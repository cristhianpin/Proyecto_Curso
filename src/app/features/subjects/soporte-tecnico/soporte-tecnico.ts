import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const SOPORTE_TECNICO: Course = {
  id: 2,
  slug: 'soporte-tecnico',
  title: 'Soporte técnico',
  category: 'Asignatura',
  level: 'Inicial',
  color: 'orange',
  icon: 'support',
  description: 'Aprende a diagnosticar, prevenir y resolver problemas de hardware, software y redes mientras brinda asistencia segura a los usuarios.',
  topics: [
    'Conceptos y tipos de soporte técnico',
    'Componentes de hardware y herramientas de diagnóstico',
    'Mantenimiento preventivo y correctivo',
    'Diagnóstico de fallas y documentación de incidentes',
    'Instalación y actualización de software',
    'Seguridad informática y atención al usuario',
  ],
  objectives: [
    'Reconocer componentes físicos y herramientas utilizadas en el soporte técnico.',
    'Diferenciar mantenimiento preventivo, correctivo, presencial y remoto.',
    'Aplicar un procedimiento básico de diagnóstico y documentar la solución.',
    'Brindar orientación segura al usuario y proteger los equipos e información.',
  ],
};

export const SOPORTE_TECNICO_QUIZ: CourseQuiz = {
  courseId: SOPORTE_TECNICO.id,
  title: SOPORTE_TECNICO.title,
  description: 'Comprueba tus conocimientos de hardware, software, mantenimiento, diagnóstico y atención al usuario.',
  questions: [
    { question: '¿Cuál es el objetivo principal del soporte técnico?', options: ['Mantener y restablecer el funcionamiento de recursos tecnológicos', 'Cambiar constantemente los equipos', 'Eliminar toda la información del usuario', 'Instalar únicamente juegos'], answer: 0 },
    { question: '¿Qué permite conocer el estado de los discos duros o unidades SSD?', options: ['CrystalDiskInfo', 'Microsoft Word', 'Paint', 'Google Maps'], answer: 0 },
    { question: '¿Qué herramienta física reduce el daño por electricidad estática?', options: ['Pulsera antiestática', 'Calculadora', 'Altavoz', 'Micrófono'], answer: 0 },
    { question: '¿Qué tipo de mantenimiento busca prevenir fallas antes de que ocurran?', options: ['Preventivo', 'Correctivo', 'Remoto', 'Telefónico'], answer: 0 },
    { question: '¿Qué mantenimiento se aplica después de que un equipo presenta una falla?', options: ['Correctivo', 'Preventivo', 'Predictivo', 'De respaldo'], answer: 0 },
    { question: '¿Cuál es un ejemplo de soporte técnico remoto?', options: ['Resolver una incidencia mediante acceso a distancia', 'Sustituir una fuente física en el taller', 'Limpiar una impresora manualmente', 'Cambiar el teclado sin comunicación'], answer: 0 },
    { question: '¿Qué herramienta permite probar si existen errores en la memoria RAM?', options: ['MemTest86', 'Gmail', 'PowerPoint', 'Canva'], answer: 0 },
    { question: '¿Qué debe realizarse antes de intervenir un equipo y acceder a datos importantes?', options: ['Aplicar seguridad y confirmar si existe respaldo', 'Formatear todas las unidades', 'Eliminar los usuarios', 'Desactivar el antivirus'], answer: 0 },
    { question: '¿Cuál es una medida principal de seguridad informática?', options: ['Usar protección contra malware y controlar accesos', 'Compartir todas las contraseñas', 'Desactivar las actualizaciones', 'Conectar equipos desconocidos sin revisar'], answer: 0 },
    { question: '¿Por qué es importante documentar un incidente técnico?', options: ['Para registrar el diagnóstico, las acciones y la solución', 'Para duplicar los problemas', 'Para eliminar el historial del equipo', 'Para reemplazar al usuario'], answer: 0 },
    { question: '¿Para qué se utiliza un multímetro en soporte técnico?', options: ['Medir voltaje, corriente y resistencia', 'Crear documentos', 'Diseñar páginas web', 'Compilar programas'], answer: 0 },
    { question: '¿Qué herramienta permite limpiar polvo acumulado dentro de un equipo?', options: ['Aire comprimido', 'Procesador de texto', 'Router', 'Monitor'], answer: 0 },
    { question: '¿Qué tipo de soporte se brinda mediante chat, correo o videollamada?', options: ['Soporte en línea', 'Mantenimiento físico obligatorio', 'Ensamblaje manual', 'Diseño gráfico'], answer: 0 },
    { question: '¿Cuál es una utilidad de un programa antivirus?', options: ['Detectar y eliminar software malicioso', 'Cambiar la memoria RAM', 'Crear redes físicas', 'Instalar monitores'], answer: 0 },
    { question: '¿Qué herramienta permite respaldar información importante?', options: ['Utilidad de copia de seguridad', 'Destornillador', 'Pulsera antiestática', 'Proyector'], answer: 0 },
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
