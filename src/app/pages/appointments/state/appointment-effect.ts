import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AppointmentService } from '../../../shared/services/appointment-service';
import { appointmentActions } from './appointment-actions';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { Router } from '@angular/router';
import { IAppointment } from '../../../models/models';

export const appointmentEffect = createEffect(
  (
    action$ = inject(Actions), 
    appointmentApi = inject(AppointmentService) // 👈 Ensure this service has @Injectable({providedIn: 'root'})
  ) => {
    return action$.pipe(
      ofType(appointmentActions.loadAppointments),
      exhaustMap(() => 
        appointmentApi.getAll().pipe(
          map((appointments:any) => 
            appointmentActions.loadAppointmentSuccess({ appointments : appointments.result })
          ),
          // ✅ FIX: Catch the error INSIDE the exhaustMap pipe
          // This prevents the main action$ stream from completing/crashing
          catchError((error) => 
            of(appointmentActions.loadAppointmentFailure({ error: error.message }))
          )
        )
      )
    );
  },
  { functional: true }
);

export const getAppointmentById = createEffect((
  action$ = inject(Actions),
  appointmentApi = inject(AppointmentService)

)=>{
  return action$.pipe(
    ofType(appointmentActions.getAppointmentById),

    exhaustMap(({appointmentId})=>{
      return appointmentApi.get(appointmentId).pipe(
        map((appointment:any)=> appointmentActions.getAppointmentByIdSuccess({appointment:appointment.result}))
      )
    }),
    catchError((error)=> of(appointmentActions.getAppointmentByIdFailure({error: error.message})))
  )
},{
  functional: true
})


export const addAppointment = createEffect(
  (action$ = inject(Actions), appointmentApi = inject(AppointmentService), route = inject(Router)) => {
    return action$.pipe(
      ofType(appointmentActions.createAppointment),

      exhaustMap(({ appointment }) => {
        return appointmentApi
          .create(appointment)
          .pipe(map((appointment:any) => {
            route.navigateByUrl('/appointments');
            return appointmentActions.createAppointmentSuccess({ appointment })
          }));
      }),
      catchError((error) =>
        of(appointmentActions.createAppointmentFailure({ error: error.message })),
      ),
    );
  },
  {
    functional: true,
  },
);


export const updateAppointment = createEffect((
    action$ = inject(Actions),
    appointmentApi = inject(AppointmentService),
    router = inject(Router)
) => {
    return action$.pipe(
        ofType(appointmentActions.updateAppointment),
        exhaustMap(({ appointment }) => 
            // We use the ID and the data to update
            appointmentApi.update(appointment.appointmentId, appointment).pipe(
                map((updatedAppointment:any) => {
                    // 1. Perform side effect (Navigation)
                    router.navigate(['/appointments']);
                    
                    // 2. Return the success action
                    return appointmentActions.updateAppointmentSuccess({ 
                        appointment: updatedAppointment 
                    });
                }),
                // 3. Catch error INSIDE the inner observable
                catchError((error) => 
                    of(appointmentActions.updateAppointmentFailure({ 
                        error: error.message || 'Update failed' 
                    }))
                )
            )
        )
    );
}, {
    functional: true
});


export const deleteAppointment = createEffect(
  (action$ = inject(Actions), appointmentApi = inject(AppointmentService)) => {
    return action$.pipe(
      ofType(appointmentActions.deleteAppointment),
      exhaustMap(({appointmentId}) => {
        return appointmentApi.delete(appointmentId).pipe(
          map(() => appointmentActions.deleteAppointmentSuccess({ appointmentId })),
          catchError((error) =>
            of(appointmentActions.deleteAppointmentFailure({ error: error.message })),
          ),
        );
      }),
    );
  },
  {
    functional: true,
  },
);  