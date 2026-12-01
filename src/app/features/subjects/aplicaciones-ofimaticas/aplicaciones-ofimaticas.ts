import { Component } from '@angular/core';
import { CourseDetail } from '../../course-detail/course-detail';
import { Course, CourseQuiz } from '../../../shared/models/course.models';

export const APLICACIONES_OFIMATICAS: Course = {
  id: 5,
  slug: 'aplicaciones-ofimaticas',
  title: 'Aplicaciones ofimáticas',
  category: 'Asignatura',
  level: 'Inicial',
  color: 'orange',
  icon: 'office',
  description: 'Utiliza aplicaciones locales y en línea para crear documentos, organizar datos, comunicar información y colaborar de forma eficiente.',
  topics: [
    'Procesamiento de texto y formatos profesionales',
    'Hojas de cálculo, datos, fórmulas y gráficos',
    'Presentaciones y comunicación visual',
    'Bases de datos y almacenamiento de información',
    'Correo electrónico y trabajo colaborativo',
    'Aplicaciones en la nube y seguridad básica',
  ],
  objectives: [
    'Crear y editar documentos con formatos, tablas y estilos adecuados.',
    'Organizar datos y aplicar fórmulas básicas en hojas de cálculo.',
    'Diseñar presentaciones claras para comunicar ideas.',
    'Seleccionar aplicaciones locales o en línea según la necesidad del trabajo.',
  ],
};

export const APLICACIONES_OFIMATICAS_QUIZ: CourseQuiz = {
  courseId: APLICACIONES_OFIMATICAS.id,
  title: APLICACIONES_OFIMATICAS.title,
  description: 'Evalúa procesadores de texto, hojas de cálculo, presentaciones, colaboración y aplicaciones en la nube.',
  questions: [
    { question: '¿Qué aplicación se utiliza para redactar documentos escritos?', options: ['Procesador de texto', 'Hoja de cálculo', 'Monitor', 'Antivirus'], answer: 0 },
    { question: '¿Qué aplicación permite organizar datos en filas y columnas?', options: ['Hoja de cálculo', 'Procesador de texto', 'Aplicación de correo', 'Editor de video'], answer: 0 },
    { question: '¿Qué herramienta permite aplicar el mismo formato a varios títulos?', options: ['Estilos', 'Papelera', 'Zoom', 'Historial'], answer: 0 },
    { question: '¿Qué elemento contiene el contenido visual de una presentación?', options: ['Diapositiva', 'Celda', 'Párrafo', 'Carpeta'], answer: 0 },
    { question: '¿Qué símbolo suele iniciar una fórmula en una hoja de cálculo?', options: ['El signo igual (=)', 'El signo numeral (#)', 'El símbolo arroba (@)', 'El signo porcentaje (%)'], answer: 0 },
    { question: '¿Qué aplicación permite trabajar documentos en línea y compartirlos?', options: ['Google Docs', 'MemTest86', 'HWMonitor', 'CrystalDiskInfo'], answer: 0 },
    { question: '¿Qué ventaja ofrece el almacenamiento en la nube?', options: ['Acceder y compartir archivos desde diferentes dispositivos', 'Eliminar los archivos al cerrar la sesión', 'Evitar toda copia de seguridad', 'Utilizar archivos sin Internet de forma permanente'], answer: 0 },
    { question: '¿Cuál es una ventaja de las aplicaciones ofimáticas locales?', options: ['Pueden utilizarse sin conexión después de estar instaladas', 'Siempre requieren Internet para abrir cualquier archivo', 'No permiten guardar información', 'Solo funcionan en teléfonos'], answer: 0 },
    { question: '¿Qué aplicación sirve para crear una hoja de cálculo en línea?', options: ['Google Sheets', 'Google Maps', 'WordPad', 'Navegador'], answer: 0 },
    { question: '¿Qué práctica ayuda a proteger documentos compartidos?', options: ['Configurar permisos y mantener contraseñas seguras', 'Compartir la contraseña con todos', 'Publicar archivos privados', 'Desactivar la autenticación'], answer: 0 },
    { question: '¿Qué aplicación permite crear bases de datos locales?', options: ['Microsoft Access', 'Microsoft Paint', 'Windows Media Player', 'Navegador'], answer: 0 },
    { question: '¿Qué aplicación se utiliza normalmente para enviar y recibir correo electrónico?', options: ['Outlook o Gmail', 'Excel', 'PowerPoint', 'Notepad'], answer: 0 },
    { question: '¿Qué aplicación permite almacenar archivos y acceder a ellos desde diferentes dispositivos?', options: ['Google Drive o OneDrive', 'MemTest86', 'CPU-Z', 'HWMonitor'], answer: 0 },
    { question: '¿Qué tipo de aplicación permite crear carteles e imágenes visuales?', options: ['Aplicación de diseño gráfico', 'Hoja de cálculo', 'Antivirus', 'Sistema operativo'], answer: 0 },
    { question: '¿Qué permite la colaboración simultánea en documentos en línea?', options: ['Que varias personas trabajen y revisen el mismo archivo', 'Que el archivo se borre al abrirse', 'Que solo una persona pueda ver el documento', 'Que no se puedan guardar cambios'], answer: 0 },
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
