import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const SISTEMA_OPERATIVO_REDES: Course = {
  id: 3,
  slug: 'sistema-operativo-redes',
  title: 'Sistema operativo y redes',
  category: 'Asignatura',
  level: 'Inicial',
  color: 'green',
  icon: 'network',
  description: 'Comprende la administración básica de sistemas operativos y los fundamentos necesarios para configurar y diagnosticar redes locales.',
  topics: [
    'Funciones y componentes de un sistema operativo',
    'Archivos, usuarios, permisos y administración básica',
    'Tipos de redes y dispositivos de interconexión',
    'Direcciones IP, máscaras y puertas de enlace',
    'Conectividad, comandos de diagnóstico y solución de fallas',
  ],
  objectives: [
    'Explicar las funciones principales de un sistema operativo.',
    'Administrar archivos y usuarios mediante herramientas básicas.',
    'Identificar los dispositivos y elementos de una red local.',
    'Comprender direcciones IP y realizar pruebas básicas de conectividad.',
  ],
};

export const SISTEMA_OPERATIVO_REDES_QUIZ: CourseQuiz = {
  courseId: SISTEMA_OPERATIVO_REDES.id,
  title: SISTEMA_OPERATIVO_REDES.title,
  description: 'Evalúa sistemas operativos, redes locales, direccionamiento IP y conectividad.',
  questions: [
    { question: '¿Cuál es una función principal del sistema operativo?', options: ['Administrar los recursos y procesos del equipo', 'Diseñar páginas web', 'Fabricar cables de red', 'Crear hojas de cálculo'], answer: 0 },
    { question: '¿Qué representa el sistema de archivos?', options: ['La forma organizada en que se almacenan y acceden a los datos', 'La velocidad del teclado', 'La marca de la impresora', 'Un protocolo de correo'], answer: 0 },
    { question: '¿Qué dispositivo conecta y dirige el tráfico entre equipos de una red local?', options: ['Switch', 'Escáner', 'Monitor', 'Parlante'], answer: 0 },
    { question: '¿Qué permite una dirección IP?', options: ['Identificar un dispositivo dentro de una red', 'Medir el brillo de la pantalla', 'Abrir una presentación', 'Comprimir una imagen'], answer: 0 },
    { question: '¿Para qué sirve una máscara de subred?', options: ['Identificar qué parte de una dirección corresponde a la red', 'Cambiar el color del sistema', 'Crear documentos', 'Instalar un controlador'], answer: 0 },
    { question: '¿Qué comprobación utiliza el comando ping?', options: ['La comunicación entre dos dispositivos', 'La cantidad de memoria RAM', 'El formato de una hoja', 'La resolución de la pantalla'], answer: 0 },
    { question: '¿Qué dispositivo proporciona normalmente la puerta de enlace predeterminada?', options: ['El router o equipo que conecta a otras redes', 'La impresora', 'El disco duro', 'El teclado'], answer: 0 },
    { question: '¿Cuál es una red inalámbrica común?', options: ['Red Wi-Fi', 'Red USB', 'Red HDMI', 'Red óptica de monitor'], answer: 0 },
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
