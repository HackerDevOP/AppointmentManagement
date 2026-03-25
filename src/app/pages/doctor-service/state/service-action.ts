import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IService } from "../../../models/models";

export const serviceActions = createActionGroup({
  source: 'Service',
  events: {
    loadService:emptyProps(),
    loadServiceSuccess:props<{services:IService[]}>(),
    loadServiceFailure:props<{error:string}>(),

    addService:props<{service:IService}>(),
    addServiceSuccess:props<{service:IService}>(),
    addServiceFailure:props<{error:string}>(),

    updateService:props<{service:IService}>(),
    updateServiceSuccess:props<{service:IService}>(),
    updateServiceFailure:props<{error:string}>(),

    deleteService:props<{id:number}>(),
    deleteServiceSuccess:props<{id:number}>(),
    deleteServiceFailure:props<{error:string}>(),

    getServiceById:props<{id:number}>(),
    getServiceByIdSuccess:props<{service:IService}>(),
    getServiceByIdFailure:props<{error:string}>(),
  }
});