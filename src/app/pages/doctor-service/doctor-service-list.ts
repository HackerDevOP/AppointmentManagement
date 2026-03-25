import { Component, input, output } from '@angular/core';
import { IService } from '../../models/models';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-doctor-service-list',
  template: `
    <!-- service table -->
    <div
      class="bg-white rounded-[2rem] border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden"
    >
      <div class="overflow-x-auto h-100">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/50 border-b border-slate-100">
              <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Service Info
              </th>
              <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Duration
              </th>
              <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Price
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            @for (service of service(); track service.serviceId) {
              <tr class="group hover:bg-pink-100/50 transition-colors">
              <td class="px-6 py-5">
                <div class="flex items-center gap-4">
                  <div
                    class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"
                  >
                    <span class="material-symbols-outlined">medical_services</span>
                  </div>
                  <div>
                    <p (click)="editService.emit(service)" class="font-bold hover:cursor-pointer hover:underline text-slate-900">
                      {{ service.serviceName }}
                    </p>
                    <p class="text-[10px] font-bold text-slate-400 uppercase">
                      ID: #{{ service.serviceId }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2 text-slate-700">
                  <span class="material-symbols-outlined text-sm text-slate-400">timer</span>
                  <span class="font-bold text-sm">{{ service.durationMinutes/60 }} Hrs</span>
                </div>
              </td>
              <td class="px-6 py-5">
                <p class="font-black text-slate-900">{{ service.price |currency}}</p>
              </td>
            </tr>
            }
          </tbody>          
        </table>
      </div>
      <!-- pagination -->
      <div
        class="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between"
      >
        <p class="text-xs font-bold text-slate-400 uppercase">Showing 2 of 15 Services</p>
        <div class="flex gap-2">
          <button
            class="px-3 py-1 rounded-lg border border-slate-200 text-slate-400 text-xs font-bold hover:bg-white transition-colors"
          >
            Prev
          </button>
          <button
            class="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-200"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  `,
  imports: [CurrencyPipe],
})
export class DoctorServiceList {
  
  service = input.required<IService[]>();
  editService = output<IService>();
}