import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.page.html',
  styleUrls: ['./loading.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class LoadingPage implements OnInit {

  constructor(private router: Router) {}

  async ngOnInit() {
    try {
      await Preferences.set({
        key: 'first_open',
        value: 'true'
      });

      setTimeout(() => {
        this.router.navigateByUrl('/interface', { replaceUrl: true });
      }, 3000);

    } catch (error) {
      console.error('Loading error:', error);
      this.router.navigateByUrl('/interface', { replaceUrl: true });
    }
  }
}