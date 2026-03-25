import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLinkWithHref, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { userKey } from '../const/appointment-const';
import { registerFeatute } from '../../pages/register/state/register-feature';
import { CommonModule } from '@angular/common';
import { extractToken, Payload } from '../../utils/token-extract';
import { registerAction } from '../../pages/register/state/register-action';

@Component({
  selector: 'app-sidebar',
  styleUrl: './style.scss',
  template: `<div class="flex min-h-screen bg-gray-50">
    <aside class="w-64 bg-white border-r border-gray-200 flex flex-col transition-all duration-300">
      <div class="p-6 flex items-center gap-3">
        <div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <span class="text-white font-bold">G</span>
        </div>
        <span class="text-xl font-bold tracking-wide text-gray-800">Appointment</span>
      </div>
      <hr class="text-slate-300 mt-2" />

      <nav class="flex-1 px-4 pt-10 space-y-1">
        <a
          routerLink="/dashboard"
          routerLinkActive="bg-pink-50"
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium cursor-pointer text-slate-600 hover:text-pink-600 hover:bg-gray-50 transition-colors rounded-xl "
        >
          <i class="pi pi-home" style="font-size: 1.2rem"></i>
          Dashboard
        </a>

        <a
          routerLink="/appointments"
          routerLinkActive="bg-pink-50"
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium cursor-pointer text-slate-600 hover:text-pink-600 hover:bg-gray-50 rounded-xl transition-colors "
        >
          <i class="pi pi-calendar-plus" style="font-size: 1.2rem"></i>
          My appointment
        </a>

        <a
          [ngClass]="user()?.role === 'client' ? 'block' : 'hidden'"
          routerLink="/book-appointment"
          routerLinkActive="bg-pink-50"
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium cursor-pointer text-slate-600 hover:text-pink-600 hover:bg-gray-50 rounded-xl transition-colors "
        >
          <i class="pi pi-book" style="font-size: 1.2rem;"></i>
          Book appointment
        </a>

        <!-- for providers only -->
        <section [ngClass]="user()?.role === 'provider' ? 'block' : 'hidden'">
          <a
            routerLink="/provider"
            routerLinkActive="bg-pink-50"
            class="flex items-center gap-3 px-3 py-2 text-sm font-medium cursor-pointer text-slate-600 hover:text-pink-600 hover:bg-gray-50 transition-colors rounded-xl "
          >
            <i class="pi pi-users" style="font-size: 1.2rem"></i>
            Providers
          </a>
        </section>
      </nav>
      <div class="p-4">
        <p
          (click)="logout()"
          class="flex gap-3 p-2 rounded-xl justify-end hover:text-red-700 tracking-widest cursor-pointer text-red-500 text-sm font-medium"
        >
          Logout
          <i class="pi pi-sign-out" style="font-size: 1.2rem"></i>
        </p>
      </div>
      <div class="p-4 border-t border-gray-100">
        <div class="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer">
          <img
            src="https://ui-avatars.com/api/?name=Alex+Doe&background=random"
            alt="Avatar"
            class="w-10 h-10 rounded-full border border-gray-200"
          />
          <div class="flex-1 overflow-hidden">
            <p class="text-sm font-semibold text-gray-800 truncate">{{ user()?.fullName }}</p>
            <p class="text-xs text-gray-500 truncate">{{ user()?.email }}</p>
          </div>
        </div>
      </div>
    </aside>

    <main class="flex-1 p-8 max-h-screen overflow-y-auto">
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Welcome to Appointments portal</h1>
      <hr class="mb-6 border-slate-300" />
      <router-outlet />
    </main>
  </div>`,
  imports: [RouterOutlet, RouterLinkActive, RouterLinkWithHref, CommonModule],
})
export class Sidebar implements OnInit {
  private readonly store = inject(Store);
  protected readonly route = inject(Router);
  protected readonly user = this.store.selectSignal(registerFeatute.selectUser);
  protected userId!: number | null;

  protected loggedUser: Payload | null = null;

  logout() {
    sessionStorage.clear();
    this.route.navigate(['/login']);
  }

  getUserId(): number | null {
    const token = sessionStorage.getItem(userKey);
    if (!token) {
      return null;
    }
    const payload = extractToken(token);
    return payload ? payload.nameid : null;
  }

  ngOnInit(): void {
    this.userId = this.getUserId();
    if (this.userId !== null && this.userId !== undefined) {
      this.store.dispatch(registerAction.loadRegisterById({ id: this.userId }));
    } else {
      console.warn('Sidebar: no logged-in user ID available to load user by ID');
    }

    const token = sessionStorage.getItem(userKey);
    const payload = token ? extractToken(token) : null;
    this.loggedUser = payload;
  }
}
