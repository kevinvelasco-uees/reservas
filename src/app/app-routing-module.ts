import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IdentificationComponent } from './Components/identification/identification.component';
import { HorariosComponent } from './Components/horarios/horarios.component';
import { AreaComponent } from './Components/area/area.component';

const routes: Routes = [
  {
    path: '',
    component: IdentificationComponent
  },
  {
    path: 'identificacion',
    component: IdentificationComponent
  },
  {
    path: 'horarios',
    component: HorariosComponent
  },
  {
    path: 'area',
    component: AreaComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

