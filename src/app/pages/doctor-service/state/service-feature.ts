import { createFeature, createReducer, on } from "@ngrx/store";
import { IService } from "../../../models/models";
import { serviceActions } from "./service-action";

export interface serviceState{
    services:IService[];
    loading:boolean;
    error:string;
    service:IService | null;  
}

export const initialServiceState:serviceState = {
    services: [],
    loading: false,
    error: "",
    service: null
}

export const serviceFeature = createFeature({
    name: 'service',
    reducer: createReducer(
        initialServiceState,
        on(serviceActions.loadService, (state) => ({
            ...state,
            loading: true
        })),
        on(serviceActions.loadServiceSuccess, (state, {services}) => ({
            ...state,
            loading: false,
            services: services
        })),
        on(serviceActions.loadServiceFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error: error,
            services: []
        })),
        on(serviceActions.addService, (state) => ({
            ...state,
            loading: true
        })),
        on(serviceActions.addServiceSuccess, (state, { service }) => ({
            ...state,
            loading: false,
            services: [...state.services, service]
        })),
        on(serviceActions.addServiceFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error: error
        })),
        on(serviceActions.updateService, (state) => ({
            ...state,
            loading: true
        })),
        on(serviceActions.updateServiceSuccess, (state, { service }) => ({
            ...state,
            loading: false,
            services: state.services.map((s) => (s.serviceId === service.serviceId ? service : s)),
        })),
        on(serviceActions.updateServiceFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error: error
        })),
        on(serviceActions.deleteService, (state) => ({
            ...state,
            loading: true
        })),
        on(serviceActions.deleteServiceSuccess, (state, { id }) => ({
            ...state,
            loading: false,
            services: state.services.filter((s) => s.serviceId !== id),
        })),
        on(serviceActions.deleteServiceFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error: error
        })),
        on(serviceActions.getServiceById, (state) => ({
            ...state,
            loading: true,
            service: null
        })),
        on(serviceActions.getServiceByIdSuccess, (state, { service }) => ({
            ...state,
            loading: false,
            service: service
        })),
        on(serviceActions.getServiceByIdFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error: error
        }))
    )
});