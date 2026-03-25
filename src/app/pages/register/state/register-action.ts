import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IUser } from "../../../models/models";

export const registerAction = createActionGroup({
    source: 'register',
    events: {
        loadRegister:emptyProps(),
        loadRegisterSuccess:props<{register:IUser[]}>(),
        loadRegisterFailure:props<{error:string}>(),

        loadRegisterById:props<{id:number}>(),
        loadRegisterByIdSuccess:props<{register:IUser}>(),
        loadRegisterByIdFailure:props<{error:string}>(),
    
        addRegister:props<{register:IUser}>(),
        addRegisterSuccess:props<{register:IUser}>(),
        addRegisterFailure:props<{error:string}>(),

        deleteRegister:props<{id:number}>(),
        deleteRegisterSuccess:props<{id:number}>(),
        deleteRegisterFailure:props<{error:string}>(),

        updateRegister:props<{register:IUser}>(),
        updateRegisterSuccess:props<{register:IUser}>(),
        updateRegisterFailure:props<{error:string}>(),
    }
})