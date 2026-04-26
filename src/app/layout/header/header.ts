import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('taskforge_user');
    this.router.navigate(['/login']);
  }
}
