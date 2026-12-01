import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const DISENO_WEB: Course = {
  id: 4,
  slug: 'diseno-web',
  title: 'Diseño web',
  category: 'Asignatura',
  level: 'Inicial',
  color: 'violet',
  icon: 'web',
  description: 'Aprende a crear páginas web estructuradas, atractivas y adaptables mediante HTML, CSS y principios de diseño accesible.',
  topics: [
    'Fundamentos de HTML y estructura semántica',
    'Enlaces, imágenes, tablas y formularios',
    'Estilos CSS y modelo de caja',
    'Diseño adaptable y maquetación responsive',
    'Accesibilidad, contraste y usabilidad',
    'Publicación y prueba de una página web',
  ],
  objectives: [
    'Crear una estructura HTML organizada y semántica.',
    'Aplicar estilos CSS para controlar diseño, color y distribución.',
    'Diseñar páginas que se adapten a diferentes tamaños de pantalla.',
    'Considerar la accesibilidad y la experiencia de uso durante el desarrollo.',
  ],
};

export const DISENO_WEB_QUIZ: CourseQuiz = {
  courseId: DISENO_WEB.id,
  title: DISENO_WEB.title,
  description: 'Repasa HTML, CSS, diseño adaptable, formularios y accesibilidad web.',
  questions: [
    { question: '¿Qué tecnología define la estructura y el contenido de una página web?', options: ['HTML', 'CSS', 'SQL', 'FTP'], answer: 0 },
    { question: '¿Qué tecnología se usa principalmente para aplicar estilos visuales?', options: ['CSS', 'DNS', 'HTTP', 'BIOS'], answer: 0 },
    { question: '¿Qué significa que un diseño web sea adaptable?', options: ['Se ajusta a distintos tamaños de pantalla', 'Solo funciona sin internet', 'Contiene más imágenes', 'Utiliza una sola fuente'], answer: 0 },
    { question: '¿Qué elemento HTML permite crear un enlace?', options: ['a', 'img', 'table', 'body'], answer: 0 },
    { question: '¿Qué etiqueta HTML se utiliza normalmente para el título principal de una página?', options: ['h1', 'img', 'input', 'table'], answer: 0 },
    { question: '¿Qué propiedad CSS cambia el color de fondo de un elemento?', options: ['background-color', 'font-size', 'text-align', 'border-radius'], answer: 0 },
    { question: '¿Para qué se utilizan las reglas responsive?', options: ['Adaptar estilos a diferentes dispositivos y dimensiones', 'Enviar correos automáticamente', 'Crear bases de datos', 'Comprimir el código HTML'], answer: 0 },
    { question: '¿Qué buena práctica mejora la accesibilidad web?', options: ['Usar etiquetas semánticas y texto alternativo adecuado', 'Eliminar todos los títulos', 'Usar solo colores claros', 'Ocultar el foco del teclado'], answer: 0 },
    { question: '¿Qué etiqueta HTML representa el contenido principal de una página?', options: ['main', 'head', 'meta', 'br'], answer: 0 },
    { question: '¿Qué etiqueta permite mostrar una imagen?', options: ['img', 'section', 'label', 'form'], answer: 0 },
    { question: '¿Qué elemento HTML crea una lista desordenada?', options: ['ul', 'ol', 'table', 'div'], answer: 0 },
    { question: '¿Qué elemento permite crear un campo de texto en un formulario?', options: ['input', 'article', 'header', 'footer'], answer: 0 },
    { question: '¿Qué modelo CSS controla relleno, borde y margen de un elemento?', options: ['Modelo de caja', 'Modelo de red', 'Modelo de datos', 'Modelo de servidor'], answer: 0 },
    { question: '¿Qué sistema CSS organiza elementos en filas y columnas bidimensionales?', options: ['CSS Grid', 'Pseudocódigo', 'HTML semántico', 'DNS'], answer: 0 },
    { question: '¿Qué propiedad se utiliza para aplicar espacio entre elementos en Flexbox?', options: ['gap', 'alt', 'href', 'lang'], answer: 0 },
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
