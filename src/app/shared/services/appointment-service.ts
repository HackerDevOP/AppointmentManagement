import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { IAppointment } from "../../models/models";
import { Observable } from "rxjs";
import { Base_API, EndPoints } from "../../core/const/appointment-const";

@Injectable({
    providedIn: 'root'
})
export class AppointmentService{
    http = inject(HttpClient)

    get(id:number):Observable<IAppointment>{
        return this.http.get<IAppointment>(`${Base_API}${EndPoints.Appointments}/${id}`);
    }

    getAll():Observable<IAppointment[]>{
        return this.http.get<IAppointment[]>(`${Base_API}${EndPoints.Appointments}`);
    }

    create(appointment: IAppointment): Observable<IAppointment> {
        return this.http.post<IAppointment>(`${Base_API}${EndPoints.Appointments}`, appointment);
    }

    update(id: number, appointment: IAppointment): Observable<IAppointment> {
        return this.http.put<IAppointment>(`${Base_API}${EndPoints.Appointments}/${id}`, appointment);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${Base_API}${EndPoints.Appointments}/${id}`);
    }
}