import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MenuLevelPageRoutingModule } from './menu-level-routing.module';

import { MenuLevelPage } from './menu-level.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MenuLevelPageRoutingModule
  ],
  declarations: [MenuLevelPage]
})
export class MenuLevelPageModule {}
