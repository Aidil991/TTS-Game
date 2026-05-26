import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-level',
  templateUrl: './menu-level.page.html',
  styleUrls: ['./menu-level.page.scss'],
  standalone: false,
})
export class MenuLevelPage implements OnInit {

  constructor(
    private router: Router
  ) { }

  ngOnInit() {
  }
  gomenu() {
    (document.activeElement as HTMLElement)?.blur();
    console.log("klik button 1 - 10");
    setTimeout(() => {
      this.router.navigate(['/level']);
    }, 50);
  }
}