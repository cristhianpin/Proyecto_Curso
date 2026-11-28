import { Course, CourseQuiz } from '../models/course.models';

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'Desarrollo Web',
    category: 'Programación',
    level: 'Intermedio',
    duration: '12 h',
    lessons: 18,
    progress: 68,
    color: 'violet',
    icon: 'code',
    description: 'Aprende HTML, CSS y JavaScript para crear sitios modernos y responsivos.',
  },
  {
    id: 2,
    title: 'Diseño UX/UI',
    category: 'Diseño',
    level: 'Principiante',
    duration: '8 h',
    lessons: 14,
    progress: 42,
    color: 'orange',
    icon: 'design',
    description: 'Domina el diseño centrado en las personas y crea interfaces atractivas.',
  },
  {
    id: 3,
    title: 'Marketing Digital',
    category: 'Negocios',
    level: 'Principiante',
    duration: '6 h',
    lessons: 10,
    progress: 25,
    color: 'green',
    icon: 'megaphone',
    description: 'Descubre estrategias para conectar marcas con audiencias reales.',
  },
];

export const COURSE_QUIZZES: CourseQuiz[] = [
  {
    courseId: 1,
    title: 'Desarrollo Web',
    description: 'Evalúa tus conocimientos de HTML, CSS y JavaScript.',
    questions: [
      { question: '¿Qué lenguaje estructura el contenido de una página web?', options: ['CSS', 'HTML', 'JavaScript', 'SQL'], answer: 1 },
      { question: '¿Para qué se utiliza principalmente CSS?', options: ['Crear bases de datos', 'Diseñar la apariencia', 'Gestionar servidores', 'Escribir APIs'], answer: 1 },
      { question: '¿Qué propiedad permite cambiar el color de fondo?', options: ['font-size', 'text-align', 'background-color', 'border-radius'], answer: 2 },
    ],
  },
  {
    courseId: 2,
    title: 'Diseño UX/UI',
    description: 'Comprueba tu dominio del diseño centrado en el usuario.',
    questions: [
      { question: '¿Qué significa UX?', options: ['Experiencia del usuario', 'Interfaz avanzada', 'Usuario externo', 'Diseño gráfico'], answer: 0 },
      { question: '¿Qué técnica ayuda a comprender las necesidades de los usuarios?', options: ['Wireframe', 'Entrevista', 'Compilación', 'Hosting'], answer: 1 },
      { question: '¿Para qué sirve un prototipo?', options: ['Almacenar datos', 'Publicar el sitio', 'Validar una solución', 'Crear bases de datos'], answer: 2 },
    ],
  },
  {
    courseId: 3,
    title: 'Marketing Digital',
    description: 'Pon a prueba tus conocimientos de estrategias digitales.',
    questions: [
      { question: '¿Qué mide el alcance de una publicación?', options: ['Usuarios únicos', 'Precio', 'Código', 'Contraseña'], answer: 0 },
      { question: '¿Qué significa SEO?', options: ['Social Email Online', 'Optimización de motores de búsqueda', 'Sistema editorial abierto', 'Servicio de publicidad'], answer: 1 },
      { question: '¿Cuál es un canal de marketing digital?', options: ['Correo electrónico', 'Papel impreso', 'Fachada física', 'Almacén'], answer: 0 },
    ],
  },
];
