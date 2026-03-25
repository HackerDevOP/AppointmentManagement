import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IAvailability } from "../../../models/models";

export const availabilityActions = createActionGroup({
    source: 'availability',
    events: {
        loadAvailability:emptyProps(),
        loadAvailabilitySuccess: props<{availability:IAvailability[]}>(),
        loadAvailabilityFailure: props<{error:string}>(),

        addAvailability:props<{alailability:IAvailability}>(),
        addAvailabilitySuccess: props<{availability:IAvailability}>(),
        addAvailabilityFailure: props<{error:string}>(),

        updateAvailability:props<{availability:IAvailability}>(),
        updateAvailabilitySuccess: props<{availability:IAvailability}>(),
        updateAvailabilityFailure: props<{error:string}>(),

        deleteAvailability:props<{availabilityId:number}>(),
        deleteAvailabilitySuccess: props<{availabilityId:number}>(),
        deleteAvailabilityFailure: props<{error:string}>(),
    }
})