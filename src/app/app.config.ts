import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { serviceFeature } from './pages/doctor-service/state/service-feature';
import * as serviceEffect from './pages/doctor-service/state/service-effect';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore(),
    // provideEffects(serviceEffect),
    // provideState(serviceFeature)
  ],
};
