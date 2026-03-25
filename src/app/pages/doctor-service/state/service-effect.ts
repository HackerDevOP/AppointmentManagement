import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { serviceActions } from './service-action';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { DoctorService } from '../../../shared/services/doctorService-service';

export const serviceEffect = createEffect(
  (
    action$ = inject(Actions), 
    doctorService = inject(DoctorService), 
  ) => {
    return action$.pipe(
      ofType(serviceActions.loadService),
      exhaustMap(() => 
        doctorService.getAll().pipe(
          map((services:any) => {
            return serviceActions.loadServiceSuccess({ services:services.result });
          }),
          // CRITICAL: Catch the error here so the effect doesn't stop working
          catchError((err) => 
            of(serviceActions.loadServiceFailure({ error: err.message }))
          )
        )
      )
    );
  },
  { functional: true }
);

export const addServiceEffect = createEffect(
  (action$ = inject(Actions), doctorService = inject(DoctorService)) => {
    return action$.pipe(
      ofType(serviceActions.addService),

      exhaustMap((action) => {
        return doctorService.create(action.service).pipe(
          map((service:any) => {
            return serviceActions.addServiceSuccess({ service: service.result });
          }),
        );
      }),
      catchError((err) => of(serviceActions.addServiceFailure({ error: err.message }))),
    );
  },
  { functional: true },
);

export const updateServiceEffect = createEffect(
  (action$ = inject(Actions), doctorService = inject(DoctorService)) => {
    return action$.pipe(
      ofType(serviceActions.updateService),

      exhaustMap((action) => {
        return doctorService.update(action.service.serviceId, action.service).pipe(
          map((service:any) => {
            return serviceActions.updateServiceSuccess({ service: service.result });
          }),
        );
      }),
      catchError((err) => of(serviceActions.updateServiceFailure({ error: err.message }))),
    );
  },
  { functional: true },
);

export const deleteServiceEffect = createEffect(
  (action$ = inject(Actions), doctorService = inject(DoctorService)) => {
    return action$.pipe(
      ofType(serviceActions.deleteService),

      exhaustMap((action) => {
        return doctorService.delete(action.id).pipe(
          map(() => {
            return serviceActions.deleteServiceSuccess({ id: action.id });
          }),
        );
      }),
      catchError((err) => of(serviceActions.deleteServiceFailure({ error: err.message }))),
    );
  },
  { functional: true },
);

export const getServiceByIdEffect = createEffect(
  (action$ = inject(Actions), doctorService = inject(DoctorService)) => {
    return action$.pipe(
      ofType(serviceActions.getServiceById),

      exhaustMap((action) => {
        return doctorService.get(action.id).pipe(
          map((service:any) => {
            return serviceActions.getServiceByIdSuccess({ service:service.result });
          }),
        );
      }),
      catchError((err) => of(serviceActions.getServiceByIdFailure({ error: err.message }))),
    );
  },
  { functional: true },
);
