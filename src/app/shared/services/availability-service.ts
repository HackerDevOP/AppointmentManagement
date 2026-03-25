import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Base_API, EndPoints } from "../../core/const/appointment-const";
import { Observable } from "rxjs";
import { IAvailability } from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class AvailabilityService{
    http = inject(HttpClient)

    get(id:number):Observable<IAvailability>{
        return this.http.get<IAvailability>(`${Base_API}${EndPoints.Availabilitys}/${id}`);    
    }

    getAll():Observable<IAvailability[]>{
        return this.http.get<IAvailability[]>(`${Base_API}${EndPoints.Availabilitys}`);
    }

    create(availability:IAvailability):Observable<IAvailability>{
        return this.http.post<IAvailability>(`${Base_API}${EndPoints.Availabilitys}`,availability);
    }

    update(id:number,availability:IAvailability):Observable<IAvailability>{
        return this.http.put<IAvailability>(`${Base_API}${EndPoints.Availabilitys}/${id}`,availability)
    }

    delete(id:number):Observable<void>{
        return this.http.delete<void>(`${Base_API}${EndPoints.Availabilitys}/${id}`)
    }
}