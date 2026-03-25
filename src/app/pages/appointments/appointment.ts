import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { AppointmentForm } from "../../shared/components/appointment-form";
import { Store } from "@ngrx/store";
import { serviceActions } from "../doctor-service/state/service-action";
import { registerAction } from "../register/state/register-action";


@Component({
    selector: 'app-appointment',
    template: `
    <app-appointment-form/>
    `,
    imports: [CommonModule, AppointmentForm],
})
export class Appointment implements OnInit {
   
    private readonly store = inject(Store);

     ngOnInit(): void {
        this.store.dispatch(serviceActions.loadService())
        this.store.dispatch(registerAction.loadRegister())
    }
}