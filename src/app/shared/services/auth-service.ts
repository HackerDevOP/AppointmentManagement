import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Base_API, EndPoints } from "../../core/const/appointment-const";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthService{
    private readonly http = inject(HttpClient)

    post(auth:request):Observable<response>{
        return this.http.post<response>(`${Base_API}${EndPoints.Auth}`,auth);
    }
}

 
export interface response {
  code: number
  message: string
  result: string
  success: boolean
}

export interface request {
  email: string
  phone: string
}