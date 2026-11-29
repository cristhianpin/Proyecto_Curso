import { Routes } from '@angular/router';
import { Menu } from './Menu/menu/menu';
import { Programacion } from './features/subjects/programacion/programacion';
import { SoporteTecnico } from './features/subjects/soporte-tecnico/soporte-tecnico';
import { SistemaOperativoRedes } from './features/subjects/sistema-operativo-redes/sistema-operativo-redes';
import { DisenoWeb } from './features/subjects/diseno-web/diseno-web';
import { AplicacionesOfimaticas } from './features/subjects/aplicaciones-ofimaticas/aplicaciones-ofimaticas';

export const routes: Routes = [
  { path: 'asignaturas/programacion', component: Programacion },
  { path: 'asignaturas/soporte-tecnico', component: SoporteTecnico },
  { path: 'asignaturas/sistema-operativo-redes', component: SistemaOperativoRedes },
  { path: 'asignaturas/diseno-web', component: DisenoWeb },
  { path: 'asignaturas/aplicaciones-ofimaticas', component: AplicacionesOfimaticas },
  { path: '', component: Menu, pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
