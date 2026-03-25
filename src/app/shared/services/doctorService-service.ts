import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Base_API, EndPoints } from "../../core/const/appointment-const";
import { Observable } from "rxjs";
import { IService } from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class DoctorService{
    http = inject(HttpClient)

    get(id:number):Observable<IService>{
        return this.http.get<IService>(`${Base_API}${EndPoints.Services}/${id}`);    
    }

    getAll():Observable<IService[]>{
        return this.http.get<IService[]>(`${Base_API}${EndPoints.Services}`);    
    }

    create(service:IService):Observable<IService>{
        return this.http.post<IService>(`${Base_API}${EndPoints.Services}`,service);    
    }

    update(id:number,service:IService):Observable<IService>{
        return this.http.put<IService>(`${Base_API}${EndPoints.Services}/${id}`,service);
    }

    delete(id:number):Observable<void>{
        return this.http.delete<void>(`${Base_API}${EndPoints.Services}/${id}`);
    }
}