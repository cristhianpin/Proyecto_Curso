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
    'Funciones y tipos de sistemas operativos',
    'Procesos, memoria, archivos y usuarios',
    'Tipos de redes y componentes de interconexión',
    'Direcciones IP, máscaras y puertas de enlace',
    'Protocolos, servicios y diagnóstico de conectividad',
    'Seguridad básica de sistemas y redes',
  ],
  objectives: [
    'Explicar las funciones principales de un sistema operativo.',
    'Administrar archivos y usuarios mediante herramientas básicas.',
    'Identificar los dispositivos y elementos de una red local.',
    'Comprender direcciones IP y realizar pruebas básicas de conectividad.',
    'Reconocer protocolos y medidas básicas de seguridad en redes.',
  ],
};

export const SISTEMA_OPERATIVO_REDES_QUIZ: CourseQuiz = {
  courseId: SISTEMA_OPERATIVO_REDES.id,
  title: SISTEMA_OPERATIVO_REDES.title,
  description: 'Evalúa sistemas operativos, tipos de redes, dispositivos, direccionamiento IP, protocolos y seguridad.',
  questions: [
    { question: '¿Cuál es una función principal del sistema operativo?', options: ['Administrar los recursos y procesos del equipo', 'Diseñar páginas web', 'Fabricar cables de red', 'Crear hojas de cálculo'], answer: 0 },
    { question: '¿Qué permite el sistema de archivos?', options: ['Organizar y controlar el acceso a los datos almacenados', 'Aumentar la velocidad del monitor', 'Crear una dirección IP pública', 'Instalar la memoria RAM'], answer: 0 },
    { question: '¿Qué sistema operativo es conocido por su uso en servidores y por ser de código abierto?', options: ['Linux', 'Windows Calculator', 'Notepad', 'Paint'], answer: 0 },
    { question: '¿Qué dispositivo conecta equipos dentro de una red local?', options: ['Switch', 'Escáner', 'Monitor', 'Parlante'], answer: 0 },
    { question: '¿Qué dispositivo permite conectar una red local con Internet u otras redes?', options: ['Router', 'Teclado', 'Impresora', 'Disco óptico'], answer: 0 },
    { question: '¿Qué proporciona un Access Point?', options: ['Conexión inalámbrica a una red', 'Memoria permanente', 'Impresión de documentos', 'Conversión de señal eléctrica'], answer: 0 },
    { question: '¿Qué permite una dirección IP?', options: ['Identificar un dispositivo dentro de una red', 'Medir el brillo de la pantalla', 'Abrir una presentación', 'Comprimir una imagen'], answer: 0 },
    { question: '¿Qué representa una dirección IP 192.168.1.10?', options: ['Una dirección IPv4 privada típica de una red local', 'Una dirección de correo', 'Una dirección MAC', 'Un nombre de dominio'], answer: 0 },
    { question: '¿Para qué sirve una máscara de subred?', options: ['Identificar qué parte de una dirección corresponde a la red', 'Cambiar el color del sistema', 'Crear documentos', 'Instalar un controlador'], answer: 0 },
    { question: '¿Qué dispositivo proporciona normalmente la puerta de enlace predeterminada?', options: ['El router o equipo que conecta a otras redes', 'La impresora', 'El disco duro', 'El teclado'], answer: 0 },
    { question: '¿Qué protocolo asigna automáticamente direcciones IP?', options: ['DHCP', 'HTTP', 'FTP', 'SMTP'], answer: 0 },
    { question: '¿Qué protocolo convierte nombres de dominio en direcciones IP?', options: ['DNS', 'DHCP', 'Ping', 'USB'], answer: 0 },
    { question: '¿Qué protocolo permite navegar por páginas web de forma segura?', options: ['HTTPS', 'FTP', 'DHCP', 'ICMP'], answer: 0 },
    { question: '¿Qué comprobación utiliza el comando ping?', options: ['La comunicación entre dos dispositivos', 'La cantidad de memoria RAM', 'El formato de una hoja', 'La resolución de la pantalla'], answer: 0 },
    { question: '¿Qué muestra el comando ipconfig o ifconfig?', options: ['La configuración de las interfaces de red', 'Las aplicaciones instaladas', 'La velocidad de escritura', 'El historial del navegador'], answer: 0 },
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
