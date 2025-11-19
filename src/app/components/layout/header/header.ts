import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
// import { Avatar } from 'primeng/avatar';
import { Menu } from 'primeng/menu';
import { AuthService } from '../../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [Menu],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit, OnDestroy {

  userMenuItems: MenuItem[] = [];
  isLoggedIn = false;

  private authSubscription?: Subscription;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.updateMenuItems();

    // Escuchar cambios del estado de sesión
    this.authSubscription = this.authService.authState$.subscribe(() => {
      this.updateMenuItems();
    });
  }

  ngOnDestroy() {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  private updateMenuItems(): void {
    this.isLoggedIn = this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.userMenuItems = [
        { label: 'Configuración', icon: 'pi pi-cog', command: () => this.onConfig() },
        { label: 'Información', icon: 'pi pi-info-circle', command: () => this.onInfo() },
        { separator: true },
        { label: 'Cerrar sesión', icon: 'pi pi-sign-out', command: () => this.onLogout() }
      ];
    } else {
      this.userMenuItems = [
        { label: 'Iniciar sesión', icon: 'pi pi-sign-in', command: () => this.goToLogin() },
        { label: 'Registrarse', icon: 'pi pi-user-plus', command: () => this.goToRegister() }
      ];
    }
  }

  onConfig() {
    console.log('Configuración clicked');
  }

  onInfo() {
    console.log('Información clicked');
  }

  private onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  private goToLogin(): void {
    this.router.navigate(['/login']);
  }

  private goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
