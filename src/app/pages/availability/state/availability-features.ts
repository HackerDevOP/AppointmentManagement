import { createFeature, createReducer, on } from "@ngrx/store";
import { IAvailability } from "../../../models/models";
import { availabilityActions } from "./availability-actions";

export interface AvailabilityState{
    availabilitys : IAvailability[],
    loading:boolean,
    error:string|null
}

export const initialAvailabilityState:AvailabilityState={
    availabilitys:[],
    loading:false,
    error:null
}

export const availabilityFeatures = createFeature({
    name:'availability',
    reducer: createReducer(
        initialAvailabilityState,
        on(availabilityActions.loadAvailability, (state)=>
        ({
            ...state,
            loading:true,
            error:null
        })),
        on(availabilityActions.loadAvailabilitySuccess, (state,{availability})=>
        ({
            ...state,
            availabilitys:availability,
            loading:false,
            error:null
        })),
        on(availabilityActions.loadAvailabilityFailure, (state,{error})=>
        ({
            ...state,
            loading:false,
            error:error
        })),

        on(availabilityActions.addAvailability, (state)=>
        ({
            ...state,
            loading:true,
            error:null
        })),
        on(availabilityActions.addAvailabilitySuccess, (state,{availability})=>
        ({
            ...state,
            availabilitys:[...state.availabilitys,availability],
            loading:false,
            error:null
        })),
        on(availabilityActions.addAvailabilityFailure, (state,{error})=>
        ({
            ...state,
            loading:false,
            error:error
        })),

        on(availabilityActions.updateAvailability, (state)=>
        ({
            ...state,
            loading:true,
            error:null
        })),
        on(availabilityActions.updateAvailabilitySuccess, (state,{availability})=>
        ({
            ...state,
            availabilitys:state.availabilitys.map((a)=> a.availabilityId === availability.availabilityId ? availability : a),
            loading:false,
            error:null
        })),
        on(availabilityActions.updateAvailabilityFailure, (state,{error})=>
        ({
            ...state,
            loading:false,
            error:error
        })),

        on(availabilityActions.deleteAvailability, (state)=>
        ({
            ...state,
            loading:true,
            error:null
        })),
        on(availabilityActions.deleteAvailabilitySuccess, (state,{availabilityId})=>
        ({
            ...state,
            availabilitys:state.availabilitys.filter((a)=> a.availabilityId !== availabilityId),
            loading:false,
            error:null
        })),
        on(availabilityActions.deleteAvailabilityFailure, (state,{error})=>
        ({
            ...state,
            loading:false,
            error:error
        })),    
    )
})