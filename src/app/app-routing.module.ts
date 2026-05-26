import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'loading',
    pathMatch: 'full'
  },
  {
    path: 'interface',
    loadChildren: () => import('./interface/interface.module').then(m => m.InterfacePageModule)
  },
  {
    path: 'menu-level',
    loadChildren: () => import('./menu-level/menu-level.module').then(m => m.MenuLevelPageModule)
  },
  {
    path: 'level',
    loadComponent: () =>
      import('./level/level.page').then(m => m.LevelPage)
  },
  {
    path: 'game/:id',
    loadComponent: () =>
      import('./game/game.page').then(m => m.GamePage)
  },
  {
    path: 'loading',
    loadChildren: () => import('./loading/loading.module').then( m => m.LoadingPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
