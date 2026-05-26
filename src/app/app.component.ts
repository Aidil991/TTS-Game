import { Component, ViewChild } from '@angular/core';
import { IonicModule, Platform, IonRouterOutlet } from '@ionic/angular';
import { RouterModule, Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { App } from '@capacitor/app';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonicModule, RouterModule]
})
export class AppComponent {

  @ViewChild(IonRouterOutlet, { static: true }) routerOutlet!: IonRouterOutlet;

  private sudahCek = false;

  constructor(
    private platform: Platform,
    private router: Router
  ) {
    this.platform.ready().then(() => {
      this.initApp();
      this.handleBackButton();
    });
  }

  async initApp() {
    if (this.sudahCek) return;
    this.sudahCek = true;

    const { value } = await Preferences.get({ key: 'first_open' });

    if (!value) {
      this.router.navigateByUrl('/loading', { replaceUrl: true });
    }
  }

  handleBackButton() {
    this.platform.backButton.subscribeWithPriority(9999, () => {

      // kalau masih ada halaman sebelumnya
      if (this.routerOutlet?.canGoBack()) {
        this.routerOutlet.pop();
      }

      // kalau sudah di halaman utama
      else {
        App.exitApp();
      }

    });
  }
}