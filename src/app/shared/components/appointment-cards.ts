import { Component, input, model, output } from "@angular/core";
import { IAppointment, ResponseIAppointment } from "../../models/models";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-appointment-cards',
    template: `
    <div [routerLink]="['/appointments', appointment().appointmentId]" (click)="appointmentId.emit(appointment().appointmentId)" class="bg-white hover:cursor-pointer rounded-3xl p-6 max-w-sm border border-slate-100 shadow-lg hover:shadow-xl hover:shadow-slate-400/75 hover:-translate-y-1 transition-all duration-300 group">
    
    @if (appointment().status === 'scheduled') {
        <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-amber-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-widest rounded-full">{{appointment().status}}</span>
      </div>
      }@else if (appointment().status === 'completed') {
        <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center group-hover:bg-emerald-500 justify-center transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-full">{{appointment().status}}</span>
      </div>
      }@else if (appointment().status === 'cancelled') {
        <div class="flex justify-between items-start mb-6">
        <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center group-hover:bg-red-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="px-3 py-1 bg-amber-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-full">cancelled</span>
      </div>
      }

      <div class="space-y-1 mb-6">
        <h3 class="text-lg font-bold text-slate-900 leading-tight">{{appointment().appointmentDate}}</h3>
        <p class="text-xs font-bold text-indigo-600 uppercase tracking-wider">{{appointment().service_name}}</p>
        <p class="text-xs font-bold text-slate-600 uppercase tracking-tighter">Client Name: <span class="text-pink-600">{{appointment().client_name}}</span></p>
      </div>

      <div class="grid grid-cols-2 gap-4 border-t border-slate-50 pt-6">
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span class="text-[11px] font-semibold">{{appointment().startTime}} {{appointment().endTime}}</span>
        </div>
        <div class="flex items-center gap-3 text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span class="text-sm font-semibold text-purple-700">{{appointment().provider_name}}</span>
        </div>
      </div>
    </div>
    `,
    imports: [RouterLink]
})
export class AppointmentCards{
    appointment = input.required<ResponseIAppointment>();
    appointmentId = output<number>();
}