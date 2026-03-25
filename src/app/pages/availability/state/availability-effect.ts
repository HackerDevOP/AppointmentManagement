import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AvailabilityService } from '../../../shared/services/availability-service';
import { availabilityActions } from './availability-actions';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { Router } from '@angular/router';

export const availabilityEffect = createEffect(
  (action$ = inject(Actions), availabilityService = inject(AvailabilityService), route = inject(Router)) => {
    return action$.pipe(
      ofType(availabilityActions.loadAvailability),
      exhaustMap(() =>
        availabilityService.getAll().pipe(          
          map((availability:any) => {
            return availabilityActions.loadAvailabilitySuccess({ availability: availability.result })
          }),
          // FIX 1: Move catchError inside the inner pipe
          catchError((error) =>
            of(availabilityActions.loadAvailabilityFailure({ error: error.message })),
          ),
        ),
      ),
    ); // FIX 2: Close the createEffect pipe here
  },
  {
    functional: true,
  },
);

export const addAvailabilityEffect = createEffect(
  (action$ = inject(Actions), availabilityService = inject(AvailabilityService), route = inject(Router)) => {
    return action$.pipe(
      ofType(availabilityActions.addAvailability),

      exhaustMap((availability) => {
        return availabilityService.create(availability.alailability).pipe(
          map((availability) => {
            route.navigateByUrl('/provider');
            return availabilityActions.addAvailabilitySuccess({ availability });
          }),
          catchError((error) => {
            return of(availabilityActions.addAvailabilityFailure({ error: error.message }));
          }),
        );
      }),
    );
  },
  { functional: true },
);

export const updateAvailabilityEffect = createEffect(
  (action$ = inject(Actions), availabilityService = inject(AvailabilityService), route = inject(Router)) => {
    return action$.pipe(
      ofType(availabilityActions.updateAvailability),
      exhaustMap((availability) => {
        return availabilityService
          .update(availability.availability.availabilityId, availability.availability)
          .pipe(
            map((availability) => {
              route.navigateByUrl('/provider');
              return availabilityActions.updateAvailabilitySuccess({ availability });
            }),
            catchError((error) => {
              return of(availabilityActions.updateAvailabilityFailure({ error: error.message }));
            }),
          );
      }),
    );
  },
  { functional: true },
);

export const deleteAvailabilityEffect = createEffect(
  (action$ = inject(Actions), availabilityService = inject(AvailabilityService)) => {
    return action$.pipe(
      ofType(availabilityActions.deleteAvailability),

      exhaustMap((availabilityId) => {
        return availabilityService.delete(availabilityId.availabilityId).pipe(
          map(() => {
            return availabilityActions.deleteAvailabilitySuccess({
              availabilityId: availabilityId.availabilityId,
            });
          }),
          catchError((error) => {
            return of(availabilityActions.deleteAvailabilityFailure({ error: error.message }));
          }),
        );
      }),
    );
  },
  { functional: true },
);
