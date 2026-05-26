import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-interface',
  templateUrl: './interface.page.html',
  styleUrls: ['./interface.page.scss'],
  standalone: false,
})
export class InterfacePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  goplay() {
    (document.activeElement as HTMLElement)?.blur();
    console.log("klik button play");
    this.router.navigate(['/menu-level']);
  }

}
