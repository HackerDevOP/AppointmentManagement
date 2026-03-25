import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { ResponseIAppointment } from "../../../models/models";

export const appointmentActions = createActionGroup({
    source: 'Appointment',
    events:{
        loadAppointments:emptyProps(),
        loadAppointmentSuccess: props<{appointments:ResponseIAppointment[]}>(),
        loadAppointmentFailure: props<{error:string}>(),
        createAppointment: props<{appointment:ResponseIAppointment}>(),
        createAppointmentSuccess: props<{appointment:ResponseIAppointment}>(),
        createAppointmentFailure: props<{error:string}>(),
        updateAppointment: props<{appointment:ResponseIAppointment}>(),
        updateAppointmentSuccess: props<{appointment:ResponseIAppointment}>(),
        updateAppointmentFailure: props<{error:string}>(),
        deleteAppointment: props<{appointmentId:number}>(),
        deleteAppointmentSuccess: props<{appointmentId:number}>(),
        deleteAppointmentFailure: props<{error:string}>(),
        getAppointmentById: props<{appointmentId:number}>(),
        getAppointmentByIdSuccess: props<{appointment:ResponseIAppointment}>(),
        getAppointmentByIdFailure: props<{error:string}>()
    }
})