import { createFeature, createReducer, on } from '@ngrx/store';
import { authActions } from './auth-action';

export interface IAuthState {
  isAuthenticated: boolean;
  errorMessage: string | null;
  isLoading: boolean;
  user: any | null;
}

export const initialAuthState: IAuthState = {
  isAuthenticated: false,
  errorMessage: null,
  isLoading: false,
  user: null,
};

export const authFeature = createFeature({
  name: 'auth',
  reducer: createReducer(
    initialAuthState,
    on(authActions.login, (state) => ({
      ...state,
      isLoading: true,
      errorMessage: null,
    })),
    on(authActions.loginSuccess, (state, { response }) => ({
      ...state,
      isAuthenticated: true,
      isLoading: false,
      user: response,
    })),
    on(authActions.loginFailure, (state, { error }) => ({
      ...state,
      isAuthenticated: false,
      isLoading: false,
      errorMessage: error,
    })),
  ),
});