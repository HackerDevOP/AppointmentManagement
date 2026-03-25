import { createFeature, createReducer, on } from "@ngrx/store"
import { ResponseIAppointment } from "../../../models/models"
import { appointmentActions } from "./appointment-actions"
export interface IAppointmentState{
    appointments: ResponseIAppointment[]
    appointment: ResponseIAppointment | null
    loading: boolean
    error: string | null
}

export const initialAppointmentState: IAppointmentState = {
    appointments: [],
    loading: false,
    error: null,
    appointment: null
}

export const appointmentFeature = createFeature({
    name: 'appointment',
    reducer:createReducer(
        initialAppointmentState,
        on(appointmentActions.loadAppointments, (state) => ({
            ...state,
            loading: true,
            error: null
        })),
        on(appointmentActions.loadAppointmentSuccess, (state, {appointments}) => ({
            ...state,
            appointments:appointments,
            loading: false,
            error: null
        })),
        on(appointmentActions.loadAppointmentFailure, (state, {error}) => ({
            ...state,
            loading: true,
            error
        })),

        on(appointmentActions.createAppointment, (state) => ({
            ...state,
            loading: true,
            error: null
        })),
        on(appointmentActions.createAppointmentSuccess, (state, {appointment}) => ({
            ...state,
            appointments: [...state.appointments, appointment],
            loading: false,
            error: null
        })),
        on(appointmentActions.createAppointmentFailure, (state, {error}) => ({
            ...state,
            loading: false,
            error
        })),

        on(appointmentActions.updateAppointment, (state) => ({
            ...state,
            loading: true,
            error: null
        })),
        on(appointmentActions.updateAppointmentSuccess, (state, {appointment}) => ({
            ...state,
            appointments: state.appointments.map(a => a.appointmentId === appointment.appointmentId ? appointment : a),
            loading: false,
            error: null
        })),
        on(appointmentActions.updateAppointmentFailure, (state, {error}) => ({
            ...state,
            loading: false,
            error
            })),

        on(appointmentActions.deleteAppointment, (state) => ({
            ...state,
            loading: true,
            error: null
        })),
        on(appointmentActions.deleteAppointmentSuccess, (state, {appointmentId}) => ({
            ...state,
            appointments: state.appointments.filter(a => a.appointmentId !== appointmentId),
            loading: false,
            error: null
        }))
        ,
        on(appointmentActions.deleteAppointmentFailure, (state, {error}) => ({
            ...state,
            loading: false,
            error
        })),

        on(appointmentActions.getAppointmentById, (state) => ({
            ...state,
            loading: true,
            error: null,
            appointment: null
        })),
        on(appointmentActions.getAppointmentByIdSuccess, (state, {appointment}) => ({
            ...state,
            appointment: appointment,
            loading: false,
            error: null
        })),
        on(appointmentActions.getAppointmentByIdFailure, (state, {error}) => ({
            ...state,
            loading: false,
            error: error,
            appointment: null
        }))
    )})
