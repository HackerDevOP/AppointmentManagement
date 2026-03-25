import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { availabilityFeatures } from './state/availability-features';
import { availabilityActions } from './state/availability-actions';
import { IAvailability } from '../../models/models';

@Component({
  selector: 'app-availablity',
  template: ` <div class="max-w-4xl mx-auto my-12 px-4">
    <div class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <div>
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">Provider Availability</h2>
        <p class="text-slate-500 font-medium mt-1">Weekly recurring schedule for Provider #108</p>
      </div>
      <button
        (click)="openModal()"
        class="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95"
      >
        <span class="material-symbols-outlined text-[20px]">edit_calendar</span>
        Modify Schedule
      </button>
    </div>
    <!-- card -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      @for (item of availabilitys(); track $index) {
        <div (click)="edit(item)"
        class="group relative bg-white border hover:cursor-pointer border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300"
      >
        <div class="flex justify-between items-start mb-4">
          <div class="bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-lg text-sm">
            {{item.dayOfWeek}}
          </div>
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
            >ID: #{{item.availabilityId}}</span
          >
        </div>

        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div
              class="rounded-full bg-slate-50 flex items-center group-hover:text-pink-600 justify-center text-indigo-600 transition-colors"
            >
              <span class="material-symbols-outlined">schedule</span>
            </div>
            <div>
              <p class="text-xs text-slate-400 font-bold uppercase tracking-wider">
                Working Hours
              </p>
              <p class="text-slate-700 text-[10px] font-bold">{{item.startTime}} — {{item.endTime}}</p>
            </div>
          </div>
        </div>        
      </div>
      }
    </div>
    <!-- note  -->
    <div class="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-3">
      <span class="material-symbols-outlined text-blue-600">info</span>
      <p class="text-sm text-blue-800 leading-relaxed">
        <strong>Note:</strong> These times are recurring weekly. If a specific date falls on a
        public holiday, the provider may still be unavailable despite these settings.
      </p>
    </div>

    <!-- model for Availability -->

    <div
      [ngClass]="isModalOpen ? 'block' : 'hidden'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
    >
      <div
        class="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl animate-in fade-in zoom-in duration-300 overflow-hidden"
      >
        <button
          (click)="closeModal()"
          class="absolute right-6 top-6 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
        >
          <span class="material-symbols-outlined">close</span>
        </button>

        <div class="bg-linear-to-br from-indigo-600 to-violet-700 p-8 text-white">
          <div class="flex items-center gap-3 mb-2">
            <span class="material-symbols-outlined text-3xl">add_task</span>
            <h2 class="text-2xl font-extrabold tracking-tight">{{editMode?'Update Availability':'New Availability'}}</h2>
          </div>
        </div>

        <form class="p-8 space-y-5">
          <div class="space-y-1.5">
            <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
              >Availability Day</label
            >
            <div class="relative">
              <span
                class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl"
                >calendar_today</span
              >
              <select
                [formControl]="availabilityForm.controls.dayOfWeek"
                class="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl transition-all font-semibold text-slate-700 outline-none"
              >
                <option value='1'>Monday</option>
                <option value='2'>Tuesday</option>
                <option value='3'>Wednesday</option>
                <option value='4'>Thursday</option>
                <option value='5'>Friday</option>
              </select>
            </div>
            <!-- day of weeks here -->

            <!-- <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                >Day of Week</label
              >
              <select
                type="text"
                class="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl transition-all font-semibold text-slate-700 outline-none"
              >
                <option selected disabled value="">Select a day</option>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
              </select>
            </div> -->
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                >Start Time</label
              >
              <input
                [formControl]="availabilityForm.controls.startTime"
                type="time"
                class="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl transition-all font-semibold text-slate-700 outline-none"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                >End Time</label
              >
              <input
                [formControl]="availabilityForm.controls.endTime"
                type="time"
                class="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl transition-all font-semibold text-slate-700 outline-none"
              />
            </div>
          </div>

          <div class="flex items-center gap-3 pt-4">
            @if (!editMode) {
              <button
            (click)="reset()"
              type="button"
              class="flex-1 px-6 py-4 text-slate-500 font-bold hover:bg-slate-100 rounded-2xl transition-colors"
            >
              Reset
            </button>
            }
            <button
              (click)="submit()"
              type="button"
              class="flex-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-4 rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95"
            >
              {{editMode ? 'Update' : 'Save'}}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>`,
  imports: [CommonModule, ReactiveFormsModule],
})
export class Availability implements OnInit {
  private readonly store = inject(Store);
  protected readonly availabilitys = this.store.selectSignal(
    availabilityFeatures.selectAvailabilitys,
  );

  isModalOpen = false;
  date = new Date();
  editMode = false;

  fb = inject(FormBuilder);
  availabilityForm = this.fb.group({
    availabilityId: [0],
    providerId: [108, [Validators.required]],
    dayOfWeek: [0, [Validators.required]],
    startTime: ['', [Validators.required]],
    endTime: ['', [Validators.required]],
  });

  edit(item:IAvailability){
    this.editMode = true;
    this.availabilityForm.patchValue({
      availabilityId: item.availabilityId,
      providerId: item.providerId,
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime,
      endTime: item.endTime
    })
    this.openModal()
  }

  reset(){
    this.availabilityForm.reset();
    this.editMode = false;
  }

  toggleModal() {
    this.isModalOpen = !this.isModalOpen
  }

  submit() {
    if (this.availabilityForm.valid) {
      const value = this.availabilityForm.value;
      value.providerId = 4;
      this.editMode
      ? this.store.dispatch(availabilityActions.updateAvailability({ availability: value as IAvailability }))
      : this.store.dispatch(availabilityActions.addAvailability({alailability:value as IAvailability}))
      this.closeModal();
      this.availabilityForm.reset();
    } else {
      console.log('invalid');
    }
  }

  ngOnInit(): void {
    this.store.dispatch(availabilityActions.loadAvailability());
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.editMode = false;
    this.availabilityForm.reset();
  }
}

