import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ResponseIAppointment } from '../../models/models';
import { Store } from '@ngrx/store';
import { appointmentActions } from '../../pages/appointments/state/appointment-actions';
import { serviceFeature } from '../../pages/doctor-service/state/service-feature';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { registerFeatute } from '../../pages/register/state/register-feature';
import { registerAction } from '../../pages/register/state/register-action';
import { serviceActions } from '../../pages/doctor-service/state/service-action';
import { userKey } from '../../core/const/appointment-const';
import { extractToken } from '../../utils/token-extract';

@Component({
  selector: 'app-appointment-form',
  template: `
    <div
      class="max-w-4xl mx-auto bg-white rounded-4xl border border-gray-100 shadow-2xl shadow-slate-400/50 overflow-hidden"
    >
      <div
        class="bg-pink-50/80 px-8 py-10 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div class="flex items-center gap-5">
          <div
            class="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 rotate-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-7 w-7 text-white -rotate-3 hover:-rotate-30 transition-all duration-300 ease-in-out"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">New Appointment</h2>
            <p class="text-slate-500 text-sm font-medium">
              Fill in the details to reserve a time slot.
            </p>
          </div>
        </div>
        <div class="text-right">
          <span class="text-sm font-semibold text-slate-700">{{
            appointmentForm.controls.createdAt.value | date
          }}</span>
        </div>
      </div>

      <form class="p-8 space-y-2" [formGroup]="appointmentForm">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Client ID</label
            >
            <input
              readonly
              formControlName="clientId"
              type="number"
              placeholder="001"
              class="w-full px-5 py-4 bg-slate-200 border-2 cursor-not-allowed border-transparent rounded-2xl transition-all outline-none font-semibold text-slate-400"
            />
          </div>

          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Provider ID</label
            >
            <select
              formControlName="providerId"
              type="number"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none font-semibold text-slate-700"
            >
              <option selected value="" disabled>Choose a provider...</option>
              @for (item of providers(); track item.userId) {
                @if (item.role === 'provider') {
                  <option [ngValue]="item.userId">{{ item.fullName }}</option>
                }
              }
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Service ID</label
            >
            <select
              formControlName="serviceId"
              type="number"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none font-semibold text-slate-700"
            >
              <option selected value="" disabled>Choose a service...</option>
              @for (item of services(); track item.serviceId) {
                <option [ngValue]="item.serviceId">{{ item.serviceName }}</option>
              }
            </select>
          </div>
        </div>

        <div class="pt-8 border-t border-slate-50 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Date</label
            >
            <input
              formControlName="appointmentDate"
              type="date"
              [min]="dateNow | date: 'yyyy-MM-dd'"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-indigo-600 focus:bg-white transition-all outline-none font-semibold text-slate-700 appearance-none"
            />
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Start Time</label
            >
            <input
              formControlName="startTime"
              type="time"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-indigo-600 focus:bg-white transition-all outline-none font-semibold text-slate-700"
            />
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >End Time</label
            >
            <input
              formControlName="endTime"
              type="time"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-indigo-600 focus:bg-white transition-all outline-none font-semibold text-slate-700"
            />
          </div>
        </div>
        <!-- for providers only -->
        <!-- <div class="pt-8 border-t border-slate-50">
          <div class="max-w-md space-y-2">
            <label class="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Current Status</label
            >
            <select
              formControlName="status"              
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-indigo-600 focus:bg-white transition-all outline-none font-semibold text-slate-700 appearance-none cursor-pointer"
            >
              <option selected value="">---Select Status---</option>
              <option value="scheduled">SCHEDULED</option>
              <option value="no-show">NO-SHOW</option>
              <option value="cancelled">CANCELLED</option>
              <option value="completed">COMPLETED</option>
            </select>
          </div>
        </div> -->

        <div class="pt-10 flex items-center justify-end gap-6">
          <button
            type="button"
            class="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors"
          >
            Discard
          </button>
          <button
            (click)="onSubmit()"
            type="button"
            class="bg-indigo-600 text-white px-10 py-4 cursor-pointer rounded-2xl font-bold text-sm shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:scale-95"
          >
            Confirm Appointment
          </button>
        </div>
      </form>
    </div>
  `,
  imports: [CommonModule, ReactiveFormsModule],
})
export class AppointmentForm implements OnInit {
  protected readonly dateNow = Date.now();
  private readonly store = inject(Store);

  protected readonly services = this.store.selectSignal(serviceFeature.selectServices);
  protected readonly providers = this.store.selectSignal(registerFeatute.selectUsers);

  onSubmit() {
    this.appointmentForm.markAsDirty;
    this.appointmentForm.markAsTouched;
    if (this.appointmentForm.valid) {
      const value = this.appointmentForm.getRawValue();
      if (new Date(value.appointmentDate as Date).getTime() <= new Date(this.dateNow).getTime()) {
        alert('For appointment Date must be in the future');
      }
      this.store.dispatch(
        appointmentActions.createAppointment({ appointment: value as ResponseIAppointment }),
      );
    } else {
      console.log('Form is invalid');
    }
  }

  fb = inject(FormBuilder);
  appointmentForm = this.fb.group({
    appointmentId: [0, [Validators.required]],
    clientId: [0, [Validators.required]],
    providerId: [0, [Validators.required]],
    serviceId: [0, [Validators.required]],
    appointmentDate: [new Date(), [Validators.required]],
    startTime: ['', [Validators.required]],
    endTime: ['', [Validators.required]],
    status: ['scheduled', [Validators.required]],
    createdAt: [new Date()],
  });

  ngOnInit(): void {
    this.store.dispatch(serviceActions.loadService());
    this.store.dispatch(registerAction.loadRegister());
    this.appointmentForm.patchValue({ clientId: 5 });

    const token = sessionStorage.getItem(userKey);
    const payload = token ? extractToken(token) : null;
    this.appointmentForm.patchValue({ clientId: payload?.nameid });
  }
}
