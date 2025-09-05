import { Routes } from '@angular/router';
import { IdentificationComponent } from './Components/identification/identification.component';
import { AreaComponent } from './Components/area/area.component';
import { HorariosComponent } from './Components/horarios/horarios.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'identificacion',
    pathMatch: 'full',
  },
  {
    path: 'identificacion',
    component: IdentificationComponent
  },
  {
    path: 'area',
    component: AreaComponent
  },
  {
    path: 'horarios',
    component: HorariosComponent
  }
];
