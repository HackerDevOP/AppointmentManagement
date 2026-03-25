import { createActionGroup, props } from "@ngrx/store";
import { request } from "../../../shared/services/auth-service";

export const authActions = createActionGroup({
    source: 'auth',
    events: {
        'Login': props<{ request: request }>(),
        'Login Success': props<{ response: string, userId:number|null}>(),
        'Login Failure': props<{ error: string }>(),
    }
})