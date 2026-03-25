import { Component, inject, OnInit } from '@angular/core';
import { AppointmentCards } from '../../shared/components/appointment-cards';
import { Store } from '@ngrx/store';
import { appointmentFeature } from './state/appointment-feature';
import { appointmentActions } from './state/appointment-actions';
import { userKey } from '../../core/const/appointment-const';
import { extractToken, Payload } from '../../utils/token-extract';

@Component({
  selector: 'app-appointments-List',
  template: `
    <div class="grid grid-cols-5 gap-5 bg-pink-50 p-5">
      @for (item of appointments(); track $index) {
        @if (loggedUser?.unique_name === item.client_name) {
          <app-appointment-cards (appointmentId)="appointmentClick($event)" [appointment]="item" />
        }@else if (loggedUser?.role === 'provider') {
          <app-appointment-cards (appointmentId)="appointmentClick($event)" [appointment]="item" />
        }
      }
      <!-- Emergency Appointment -->
      <div
        class="bg-white rounded-3xl w-full col-span-2 p-6 border border-rose-100 shadow-md shadow-rose-100/20 hover:shadow-xl transition-all duration-300 group border-l-4 border-l-rose-500"
      >
        <div class="flex justify-between items-start mb-6">
          <div
            class="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center group-hover:bg-rose-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6 text-rose-600 group-hover:text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <span
            class="px-3 py-1 bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full animate-pulse"
            >Urgent</span
          >
        </div>

        <div class="space-y-1 mb-6">
          <h3 class="text-lg font-bold text-slate-900 leading-tight">Marcus Vane</h3>
          <p class="text-xs font-bold text-rose-600 uppercase tracking-tighter">
            Emergency • Admissions • Trauma
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4 border-t border-rose-50 pt-6">
          <div class="flex items-center gap-3 text-slate-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span class="text-sm font-black text-rose-600">24/7 Service</span>
          </div>
          <div class="grid grid-cols-2 items-center gap-3 text-slate-500">
            <div class="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 me-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span class="text-sm font-semibold text-slate-700">ER Team A</span>
            </div>
            <div class="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 me-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span class="text-sm font-semibold text-slate-700">BBC Team</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [AppointmentCards],
})
export class AppointmentsList implements OnInit {
  private store = inject(Store);
  protected loggedUser: Payload | null = null;
  protected readonly appointments = this.store.selectSignal(appointmentFeature.selectAppointments);

  appointmentClick(appointmentId: number) {}

  ngOnInit(): void {
    this.store.dispatch(appointmentActions.loadAppointments());

    const token = sessionStorage.getItem(userKey);
    const payload = token ? extractToken(token) : null;
    this.loggedUser = payload;
  }
}
