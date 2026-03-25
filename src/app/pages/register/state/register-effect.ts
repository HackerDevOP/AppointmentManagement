import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserService } from '../../../shared/services/user-service';
import { registerAction } from './register-action';
import { catchError, exhaustMap, map, of } from 'rxjs';

export const registerEffect = createEffect(
  (action$ = inject(Actions), user_api = inject(UserService)) => {
    return action$.pipe(
      ofType(registerAction.loadRegister),

      exhaustMap(() => {
        return user_api
          .getAll()
          .pipe(map((users: any) => registerAction.loadRegisterSuccess({ register: users.result || users })));
      }),
      catchError((err) => {
        return of(registerAction.loadRegisterFailure({ error: err }));
      }),
    );
  },
  { functional: true },
);

export const registerByIdEffect = createEffect(
  (action$ = inject(Actions), user_api = inject(UserService)) => {
    return action$.pipe(
      ofType(registerAction.loadRegisterById),

      exhaustMap(({ id }) =>
        user_api.get(id).pipe(
          map((user: any) =>
            registerAction.loadRegisterByIdSuccess({ register: user.result || user }),
          ),
          catchError((error) => of(registerAction.loadRegisterByIdFailure({ error }))),
        ),
      ),
    );
  },
  { functional: true },
);

export const addRegisterEffect = createEffect(
  (action$ = inject(Actions), user_api = inject(UserService)) => {
    {
      return action$.pipe(
        ofType(registerAction.addRegister),
        exhaustMap(({ register }) => {
          return user_api.create(register).pipe(
            map((user) => registerAction.addRegisterSuccess({ register: user })),
            catchError((error) => of(registerAction.addRegisterFailure({ error }))),
          );
        }),
      );
    }
  },
  {
    functional: true,
  },
);

export const updateRegisterEffect = createEffect(
  (action$ = inject(Actions), user_api = inject(UserService)) => {
    return action$.pipe(
      ofType(registerAction.updateRegister),
      exhaustMap(({ register }) => {
        return user_api.update(register.userId, register).pipe(
          map((user) => registerAction.updateRegisterSuccess({ register: user })),
          catchError((error) => of(registerAction.updateRegisterFailure({ error }))),
        );
      }),
    );
  },
  { functional: true },
);

export const deleteRegisterEffect = createEffect(
  (action$ = inject(Actions), user_api = inject(UserService)) => {
    return action$.pipe(
      ofType(registerAction.deleteRegister),
      exhaustMap(({ id }) => {
        return user_api.delete(id).pipe(
          map(() => registerAction.deleteRegisterSuccess({ id })),
          catchError((error) => of(registerAction.deleteRegisterFailure({ error }))),
        );
      }),
    );
  },
  {
    functional: true,
  },
);
