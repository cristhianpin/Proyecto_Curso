import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const PROGRAMACION: Course = {
  id: 1,
  slug: 'programacion',
  title: 'Programación',
  category: 'Asignatura',
  level: 'Inicial',
  color: 'violet',
  icon: 'code',
  description: 'Desarrolla el razonamiento lógico y aprende a resolver problemas mediante algoritmos y estructuras básicas de programación.',
  topics: [
    'Fundamentos del pensamiento computacional',
    'Algoritmos y pseudocódigo',
    'Variables, constantes y tipos de datos',
    'Condicionales, ciclos y operadores',
    'Funciones y organización del código',
    'Prueba y depuración de programas',
  ],
  objectives: [
    'Analizar un problema y representar su solución mediante un algoritmo.',
    'Utilizar variables, estructuras condicionales y ciclos correctamente.',
    'Organizar instrucciones en funciones y reconocer errores básicos de programación.',
  ],
};

export const PROGRAMACION_QUIZ: CourseQuiz = {
  courseId: PROGRAMACION.id,
  title: PROGRAMACION.title,
  description: 'Evalúa algoritmos, variables, estructuras de control y fundamentos de programación.',
  questions: [
    { question: '¿Qué es un algoritmo?', options: ['Una secuencia ordenada de pasos para resolver un problema', 'Un componente físico del computador', 'Una imagen almacenada en el disco', 'Un cable de red'], answer: 0 },
    { question: '¿Para qué se utiliza una variable?', options: ['Almacenar un dato que puede cambiar durante la ejecución', 'Crear una conexión a Internet', 'Apagar permanentemente el equipo', 'Representar únicamente imágenes'], answer: 0 },
    { question: '¿Qué estructura permite tomar una decisión según una condición?', options: ['Condicional', 'Papelera', 'Dirección IP', 'Hoja de cálculo'], answer: 0 },
    { question: '¿Qué estructura se utiliza para repetir instrucciones varias veces?', options: ['Ciclo o bucle', 'Punto de restauración', 'Sistema operativo', 'Proyector'], answer: 0 },
    { question: '¿Qué representa el pseudocódigo?', options: ['Una descripción lógica de un algoritmo antes de implementarlo', 'El ensamblaje físico de una computadora', 'Una tabla de direcciones IP', 'Un archivo comprimido'], answer: 0 },
    { question: '¿Qué es una función en programación?', options: ['Un bloque reutilizable que realiza una tarea específica', 'Una falla de hardware', 'Un tipo de red inalámbrica', 'Una diapositiva'], answer: 0 },
    { question: '¿Cuál es el propósito principal de la depuración?', options: ['Encontrar y corregir errores en un programa', 'Aumentar el tamaño de los archivos', 'Instalar impresoras', 'Cambiar el fondo de pantalla'], answer: 0 },
    { question: '¿Qué operador permite comparar si dos valores son iguales?', options: ['Operador de igualdad', 'Operador de impresión', 'Operador de red', 'Operador de formato'], answer: 0 },
    { question: '¿Qué técnica divide un problema grande en partes pequeñas?', options: ['Descomposición', 'Compresión', 'Instalación', 'Publicación'], answer: 0 },
    { question: '¿Qué tipo de dato representa valores verdaderos o falsos?', options: ['Booleano', 'Entero', 'Cadena', 'Imagen'], answer: 0 },
    { question: '¿Qué operador lógico une dos condiciones que deben cumplirse?', options: ['Y lógico', 'Igual a', 'Mayor que', 'Asignación'], answer: 0 },
    { question: '¿Qué ciclo suele utilizarse cuando se conoce la cantidad de repeticiones?', options: ['Para', 'Mientras', 'Switch', 'Función'], answer: 0 },
    { question: '¿Qué representa una constante?', options: ['Un valor que no debería cambiar durante la ejecución', 'Una variable sin nombre', 'Un conjunto de instrucciones vacías', 'Una falla de sintaxis'], answer: 0 },
    { question: '¿Qué error ocurre cuando el programa se ejecuta pero entrega un resultado incorrecto?', options: ['Error lógico', 'Error de hardware', 'Error de red', 'Error de impresión'], answer: 0 },
    { question: '¿Qué parte de una función permite comunicar información hacia ella?', options: ['Los parámetros', 'La memoria RAM', 'El disco duro', 'La pantalla'], answer: 0 },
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
