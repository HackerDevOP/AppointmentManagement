import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { appointmentFeature } from './pages/appointments/state/appointment-feature';
import * as appointmentEffect from './pages/appointments/state/appointment-effect';
import { serviceFeature } from './pages/doctor-service/state/service-feature';
import * as serviceEffect from './pages/doctor-service/state/service-effect';
import { availabilityFeatures } from './pages/availability/state/availability-features';
import * as availabilityEffect from './pages/availability/state/availability-effect';
import { registerFeatute } from './pages/register/state/register-feature';
import * as registerEffect from './pages/register/state/register-effect';
import { authFeature } from './pages/login/state/auth-feature';
import * as authEffect from './pages/login/state/auth-effect';
import { authGuard } from './core/guards/auth-guard';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
    providers: [provideState(authFeature), provideEffects(authEffect)],
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
    providers: [provideState(registerFeatute), provideEffects(registerEffect)],
  },
  {
    path: '',
    loadComponent: () => import('./core/components/sidebar').then((m) => m.Sidebar),
    providers: [provideState(registerFeatute), provideEffects(registerEffect)],
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
        providers: [provideState(registerFeatute), provideEffects(registerEffect)],
      },
      {
        path: 'provider',
        loadComponent: () => import('./pages/provider-section/provider').then((m) => m.Provider),
        providers: [
          provideState(serviceFeature),
          provideEffects(serviceEffect),
          provideState(availabilityFeatures),
          provideEffects(availabilityEffect),
        ],
      },

      {
        path: 'appointments',
        loadComponent: () =>
          import('./pages/appointments/appointments-list').then((m) => m.AppointmentsList),
        providers: [
          provideState(appointmentFeature),
          provideEffects(appointmentEffect)
        ],
      },
      {
        path: 'appointments/:id',
        loadComponent: () =>
          import('./shared/components/appointment-details').then((m) => m.AppointmentsDetails),
        providers: [
          provideState(appointmentFeature),
          provideEffects(appointmentEffect),
          provideState(registerFeatute),
          provideEffects(registerEffect),
        ],
      },
      {
        path: 'book-appointment',
        loadComponent: () => import('./pages/appointments/appointment').then((m) => m.Appointment),
        providers: [
          provideState(appointmentFeature),
          provideEffects(appointmentEffect),
          provideState(serviceFeature),
          provideEffects(serviceEffect),
          provideState(registerFeatute),
          provideEffects(registerEffect),
        ],
      },
    ],
  },
];
