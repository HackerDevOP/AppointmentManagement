import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../../shared/services/auth-service';
import { authActions } from './auth-action';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http'; // Ensure this is imported
import { userKey } from '../../../core/const/appointment-const';
import { Router } from '@angular/router';
import { extractToken } from '../../../utils/token-extract';

export const authEffect = createEffect(
  (action$ = inject(Actions), auth_api = inject(AuthService), route = inject(Router)) => {
    return action$.pipe(
      ofType(authActions.login),
      exhaustMap(({ request }) =>
        auth_api.post(request).pipe(
          map((res) => {            
            // Store token string exactly as returned (for extraction)
            sessionStorage.setItem(userKey, res.result);
            const payload = extractToken(res.result);
            if (payload) {
              route.navigate(['/dashboard']);
              return authActions.loginSuccess({ response: res.result, userId: payload.nameid });
            }
            route.navigate(['/dashboard']);
            return authActions.loginSuccess({ response: res.result, userId: null });
          }),
          catchError((error: HttpErrorResponse) => {
            return of(authActions.loginFailure({ error: error.error.message }));
          }),
        ),
      ),
    );
  },
  {
    functional: true,
  },
);
