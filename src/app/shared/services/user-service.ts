import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IUser } from "../../models/models";
import { Base_API, EndPoints } from "../../core/const/appointment-const";

@Injectable({
  providedIn: 'root'
})
export class UserService{
    http = inject(HttpClient)

    get(id:number):Observable<IUser>{
        return this.http.get<IUser>(`${Base_API}${EndPoints.Users}/${id}`);    
    }

    getAll():Observable<IUser[]>{
        return this.http.get<IUser[]>(`${Base_API}${EndPoints.Users}`);    
    }

    create(user:IUser):Observable<IUser>{
        return this.http.post<IUser>(`${Base_API}${EndPoints.Users}`,user);
    }

    update(id:number, user:IUser):Observable<IUser>{
        return this.http.put<IUser>(`${Base_API}${EndPoints.Users}/${id}`,user);
    }

    delete(id:number):Observable<void>{
        return this.http.delete<void>(`${Base_API}${EndPoints.Users}/${id}`);
    }
}