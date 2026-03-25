import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";
import { appointmentFeature } from "../../pages/appointments/state/appointment-feature";
import { Store } from "@ngrx/store";
import { appointmentActions } from "../../pages/appointments/state/appointment-actions";

@Component({
    selector: 'app-appointment-list',
    template: `<div class="max-w-6xl mx-auto p-6 space-y-8 bg-slate-50 min-h-screen">
  
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
    <div>
      <h1 class="text-3xl font-black text-slate-900 tracking-tight">Daily Rounds</h1>
      <p class="text-slate-500 font-medium">Viewing 12 appointments for Friday, March 20</p>
    </div>
    <div class="flex gap-3">
      <button class="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
        Filter
      </button>
      <button routerLink="/book-appointment" class="flex items-center gap-2 px-6 py-2.5 bg-rose-600 text-white rounded-xl text-sm font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-200">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
        New Appointment
      </button>
    </div>
  </div>
    <!-- Card UI -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <!-- Confirmed Appointment -->
   
    <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group">
      <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center group-hover:bg-emerald-500 justify-center transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-full">completed</span>
      </div>

      <div class="space-y-1 mb-6">
        <h3 class="text-lg font-bold text-slate-900 leading-tight">Provider Id</h3>
        <p class="text-xs font-bold text-indigo-600 uppercase tracking-tighter">Service Id</p>
      </div>

      <div class="grid grid-cols-2 gap-4 border-t border-slate-50 pt-6">
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span class="text-sm font-semibold">09:00 AM</span>
        </div>
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span class="text-sm font-semibold text-slate-700">Dr. House</span>
        </div>
      </div>
    </div>
    <!-- Sceduled Appointment -->
    <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group">
      <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-amber-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-widest rounded-full">scheduled</span>
      </div>

      <div class="space-y-1 mb-6">
        <h3 class="text-lg font-bold text-slate-900 leading-tight">Sarah Chen</h3>
        <p class="text-xs font-bold text-indigo-600 uppercase tracking-tighter">Neurology • MRI Scan</p>
      </div>

      <div class="grid grid-cols-2 gap-4 border-t border-slate-50 pt-6">
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span class="text-sm font-semibold">11:30 AM</span>
        </div>
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span class="text-sm font-semibold text-slate-700">Dr. Watson</span>
        </div>
      </div>
    </div>
    <!-- Cancelled Appointment -->
    <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group">
      <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-red-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-widest rounded-full">cancelled</span>
      </div>

      <div class="space-y-1 mb-6">
        <h3 class="text-lg font-bold text-slate-900 leading-tight">Sarah Chen</h3>
        <p class="text-xs font-bold text-indigo-600 uppercase tracking-tighter">Neurology • MRI Scan</p>
      </div>

      <div class="grid grid-cols-2 gap-4 border-t border-slate-50 pt-6">
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span class="text-sm font-semibold">11:30 AM</span>
        </div>
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span class="text-sm font-semibold text-slate-700">Dr. Watson</span>
        </div>
      </div>
    </div>
    <!-- Emergency Appointment -->
    <div class="bg-white rounded-3xl p-6 border border-rose-100 shadow-md shadow-rose-100/20 hover:shadow-xl transition-all duration-300 group border-l-4 border-l-rose-500">
      <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center group-hover:bg-rose-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-rose-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full animate-pulse">Urgent</span>
      </div>

      <div class="space-y-1 mb-6">
        <h3 class="text-lg font-bold text-slate-900 leading-tight">Marcus Vane</h3>
        <p class="text-xs font-bold text-rose-600 uppercase tracking-tighter">Emergency • Acute Trauma</p>
      </div>

      <div class="grid grid-cols-2 gap-4 border-t border-rose-50 pt-6">
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span class="text-sm font-black text-rose-600">02:15 PM</span>
        </div>
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span class="text-sm font-semibold text-slate-700">ER Team A</span>
        </div>
      </div>
    </div>

  </div>
</div>`,
    imports: [CommonModule, RouterLink],
})
export class AppointmentList implements OnInit{
  
  private readonly store = inject(Store)
  protected readonly appointments = this.store.selectSignal(appointmentFeature.selectAppointments);
  

ngOnInit(): void {
    this.store.dispatch(appointmentActions.loadAppointments());
    console.log(this.appointments())  
  }
}