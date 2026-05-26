import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MenuLevelPage } from './menu-level.page';

const routes: Routes = [
  {
    path: '',
    component: MenuLevelPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MenuLevelPageRoutingModule {}
