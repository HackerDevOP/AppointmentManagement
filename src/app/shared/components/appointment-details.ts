import { Component, inject, OnInit, output } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { appointmentActions } from '../../pages/appointments/state/appointment-actions';
import { appointmentFeature } from '../../pages/appointments/state/appointment-feature';
import { DatePipe } from '@angular/common';
import { TimeStringPipe } from '../../utils/time-pipe';
import { IAppointment, ResponseIAppointment } from '../../models/models';

@Component({
  selector: 'app-appointments-details',
  template: `
    <div
      class="max-w-2xl mx-auto my-8 bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100"
    >
      <header class="relative p-8 bg-linear-to-br from-cyan-900 to-slate-800 text-white">
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight mb-2">Appointment Details</h1>
            <p class="text-cyan-200 text-sm font-medium flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">event_available</span>
              Review and manage this session
            </p>
          </div>
          @if (appointment()?.status === 'scheduled') {
            <span
              class="px-4 py-1.5 rounded-full bg-amber-400 text-white text-xs font-bold animate-pulse ease-out uppercase tracking-wider shadow-lg shadow-amber-950/20"
            >
              {{ appointment()?.status }}
            </span>
          } @else if (appointment()?.status === 'cancelled') {
            <span
              class="px-4 py-1.5 rounded-full bg-red-400 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-950/20"
            >
              {{ appointment()?.status }}
            </span>
          }
        </div>

        <span
          class="material-symbols-outlined absolute -right-4 -bottom-4 text-white/5 text-9xl pointer-events-none"
        >
          calendar_month
        </span>
      </header>

      <div class="p-8 space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100">
            <h3 class="text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-3">
              General Information
            </h3>
            <div class="space-y-3">
              <div>
                <p class="text-xs text-slate-500">Appointment ID</p>
                <p class="font-mono font-bold text-slate-800 text-lg">
                  #{{ appointment()?.appointmentId }}
                </p>
              </div>
              <div>
                <p class="text-xs text-slate-500">Created At</p>
                <p class="font-semibold text-slate-700">
                  {{ appointment()?.createdAt | date: 'medium' }}
                </p>
              </div>
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-cyan-50 border border-cyan-100">
            <h3 class="text-cyan-600 text-[10px] uppercase tracking-widest font-bold mb-3">
              Schedule
            </h3>
            <div class="space-y-3">
              <div>
                <p class="text-xs text-cyan-600/70">Date</p>
                <p class="font-bold text-cyan-900 text-lg">
                  {{ appointment()?.appointmentDate| date: 'longDate' }}
                </p>
              </div>
              <div class="flex gap-4">
                <div>
                  <p class="text-xs text-cyan-600/70">Start</p>
                  <p class="font-bold text-cyan-900">
                    {{ appointment()?.startTime ?? '' | timeOnly }}
                  </p>
                </div>
                <div class="w-px h-8 bg-cyan-200 self-end"></div>
                <div>
                  <p class="text-xs text-cyan-600/70">End</p>
                  <p class="font-bold text-cyan-900">
                    {{ appointment()?.endTime ?? '' | timeOnly }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-slate-50 border border-slate-100">
          <h3 class="text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-4">
            Participants & Service
          </h3>
          <div class="grid grid-cols-3 gap-4 text-center">
            <div class="space-y-1">
              <div
                class="mx-auto w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-cyan-700"
              >
                <span class="material-symbols-outlined">person</span>
              </div>
              <p class="text-[10px] text-slate-500">Client ID</p>
              <p class="font-bold text-slate-800">{{ appointment()?.client_name }}</p>
            </div>
            <div class="space-y-1">
              <div
                class="mx-auto w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-cyan-700"
              >
                <span class="material-symbols-outlined">medical_services</span>
              </div>
              <p class="text-[10px] text-slate-500">Provider ID</p>
              <p class="font-bold text-slate-800">{{ appointment()?.provider_name }}</p>
            </div>
            <div class="space-y-1">
              <div
                class="mx-auto w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-cyan-700"
              >
                <span class="material-symbols-outlined">category</span>
              </div>
              <p class="text-[10px] text-slate-500">Service ID</p>
              <p class="font-bold text-slate-800">{{ appointment()?.service_name }}</p>
            </div>
          </div>
        </div>
      </div>

      <footer
        class="p-6 bg-linear-to-br from-cyan-900 to-slate-800 border-t border-slate-300 flex justify-between flex-col sm:flex-row-reverse gap-3"
      >
        @if (appointment()?.status === 'scheduled') {
          <button
          (click)="cancelAppointment(appointment()?.appointmentId!)"
          type="button"
          class="bg-red-600 text-white px-10 py-4 rounded-2xl font-bold text-sm shadow-xl hover:shadow-cyan-800/50 hover:bg-red-700 hover:-translate-y-1 transition-all active:scale-95"
        >
          Cancel Appointment
        </button>
        }
        <button
          routerLink="/appointments"
          class="sm:px-4 py-3 text-slate-500 text-lg hover:cursor-pointer hover:text-slate-600 font-semibold flex items-center justify-center gap-1"
        >
          <span class="material-symbols-outlined hover:text-white transition-all"
            >arrow_back</span            
          >
          Back to Appointments
        </button>
      </footer>
    </div>
  `,
  imports: [DatePipe, RouterLink, TimeStringPipe],
})
export class AppointmentsDetails implements OnInit {
  private readonly store = inject(Store);
  private activatedRoute = inject(ActivatedRoute);
  protected readonly appointment = this.store.selectSignal(appointmentFeature.selectAppointment);
  readonly appointmentId = this.activatedRoute.snapshot.params['id'];
  protected readonly route = inject(Router)

  ngOnInit(): void {
    this.store.dispatch(
      appointmentActions.getAppointmentById({
        appointmentId: this.appointmentId,
      }),
    );
  }

  cancelAppointment(id: number) {
    if (this.appointment()?.status === 'scheduled') {
      // this.store.dispatch(
      //   appointmentActions.deleteAppointment({ appointmentId: id }),
      // );
      this.store.dispatch(appointmentActions.updateAppointment({appointment: {...this.appointment()!, status: 'cancelled'} as ResponseIAppointment }))
      this.route.navigate(['/appointments'])
    }
  }
}