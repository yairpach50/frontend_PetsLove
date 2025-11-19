import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Aside } from './components/layout/aside/aside';
import { Footer } from './components/layout/footer/footer';
import { Header } from './components/layout/header/header';
import { filter } from 'rxjs';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Aside, Footer, Header, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    title = 'PetsLove';

    //  Controla si se muestra el layout o no
    showLayout = signal(true);

    constructor(private router: Router) {
      this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe((event: NavigationEnd) => {
          const hideLayoutRoutes = ['/login', '/register'];
          this.showLayout.set(!hideLayoutRoutes.includes(event.url));
        });
    }
}
