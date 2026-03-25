import { createFeature, createReducer, on } from "@ngrx/store";
import { IUser } from "../../../models/models";
import { registerAction } from "./register-action";

export interface registerState{
    users:IUser[],
    user: IUser|null,
    loading:boolean,
    error:string|null,
}

export const initialRegisterState:registerState={
    users:[],
    user:null,
    loading:false,
    error:null,
}

export const registerFeatute = createFeature({
    name:'register',
    reducer: createReducer(
        initialRegisterState,
        on(registerAction.loadRegister, (state)=>({
            ...state,
            loading:true,
        })),
        on(registerAction.loadRegisterSuccess, (state,{register})=>({
            ...state,
            users:register,
            loading:false,
        })),
        on(registerAction.loadRegisterFailure, (state,{error})=>({
            ...state,
            error,
            loading:false,
        })),

        on(registerAction.loadRegisterById, (state)=>({
            ...state,
            loading:true,
        })),
        on(registerAction.loadRegisterByIdSuccess, (state,{register})=>({
            ...state,
            user:register,
            loading:false,
        })),
        on(registerAction.loadRegisterByIdFailure, (state,{error})=>({
            ...state,
            error,
            loading:false,
        })),

        on(registerAction.addRegister, (state)=>({
            ...state,
            loading:true,
        })),
        on(registerAction.addRegisterSuccess, (state,{register})=>({
            ...state,
            user:register,
            loading:false,
        })),
        on(registerAction.addRegisterFailure, (state,{error})=>({
            ...state,
            error,
            loading:false,
        })),

        on(registerAction.updateRegister, (state)=>({
            ...state,
            loading:true,
        })),
        on(registerAction.updateRegisterSuccess, (state,{register})=>({
            ...state,
            users:state.users.map((user)=>user.userId === register.userId ? register : user),
            loading:false,
        })),
        on(registerAction.updateRegisterFailure, (state,{error})=>({
            ...state,
            error,
            loading:false,
        })),
        
        on(registerAction.deleteRegister, (state)=>({
            ...state,
            loading:true,
        })),
        on(registerAction.deleteRegisterSuccess, (state,{id})=>({
            ...state,
            users:state.users.filter((user)=>user.userId !== id),
            loading:false,
        })),
        on(registerAction.deleteRegisterFailure, (state,{error})=>({
            ...state,
            error,
            loading:false,
        })),
    )

})