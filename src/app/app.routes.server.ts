import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'asignaturas/programacion',
    renderMode: RenderMode.Server
  },
  {
    path: 'asignaturas/soporte-tecnico',
    renderMode: RenderMode.Server
  },
  {
    path: 'asignaturas/sistema-operativo-redes',
    renderMode: RenderMode.Server
  },
  {
    path: 'asignaturas/diseno-web',
    renderMode: RenderMode.Server
  },
  {
    path: 'asignaturas/aplicaciones-ofimaticas',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
