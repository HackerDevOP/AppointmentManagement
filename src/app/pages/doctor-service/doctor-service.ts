import { CommonModule } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { IService } from '../../models/models';
import { form, required, FormField, min } from '@angular/forms/signals';
import { DoctorServiceList } from './doctor-service-list';
import { Store } from '@ngrx/store';
import { serviceFeature } from './state/service-feature';
import { serviceActions } from './state/service-action';

@Component({
  selector: 'app-doctor-service',
  template: `
    <div class="mx-auto space-y-5 my-10">
      <div class="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h2 class="text-4xl font-black text-slate-900 tracking-tight">Service Catalog</h2>
          <p class="text-slate-500 font-medium mt-1">
            Manage and view your active service offerings.
          </p>
        </div>
        <button
          (click)="openModal()"
          class="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-emerald-200 transition-all active:scale-95"
        >
          <span class="material-symbols-outlined">add_box</span>
          Add New Service
        </button>
      </div>

      <!-- service table -->
      <app-doctor-service-list (editService)="editService($event)" [service]="services()" />

      <!-- model for Service -->
      <div
        [ngClass]="isModalOpen ? 'block' : 'hidden'"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
      >
        <div
          class="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl animate-in fade-in zoom-in duration-300 overflow-hidden"
        >
          <button
            (click)="closeModal()"
            class="absolute right-6 top-6 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors outline-none"
          >
            <span class="material-symbols-outlined">close</span>
          </button>

          <div class="bg-linear-to-br from-emerald-600 to-teal-700 p-8 text-white">
            <div class="flex items-center gap-3 mb-2">
              <span class="material-symbols-outlined text-3xl">add_business</span>
              <h2 class="text-2xl font-extrabold tracking-tight">
                {{ isEditMode() ? 'Update Service' : 'Add New Service' }}
              </h2>
            </div>
            <p class="text-emerald-100 text-sm font-medium opacity-90">
              Define a new offering for your service catalog.
            </p>
          </div>

          <form class="p-8 space-y-5">
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                >Service Name</label
              >
              <div class="relative">
                <span
                  class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl"
                  >label</span
                >
                <input
                  [formField]="serviceForm.serviceName"
                  type="text"
                  placeholder="e.g. Initial Consultation"
                  class="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl transition-all font-semibold text-slate-700 outline-none"
                />
                <div>
                  @if (
                    serviceForm().touched() && serviceForm().dirty() && serviceForm().invalid()
                  ) {
                    @for (error of serviceForm.serviceName().errors(); track $index) {
                      <p class="text-[11px] font-bold text-rose-500 flex items-center gap-1.5 ml-1">
                        {{ error.message }}
                      </p>
                    }
                  }
                </div>
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                >Description</label
              >
              <textarea
                [formField]="serviceForm.description"
                placeholder="What does this service include?"
                rows="2"
                class="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl transition-all font-medium text-slate-700 outline-none resize-none"
              ></textarea>
              <div>
                @if (serviceForm().touched() && serviceForm().dirty() && serviceForm().invalid()) {
                  @for (error of serviceForm.description().errors(); track $index) {
                    <p class="text-[11px] font-bold text-rose-500 flex items-center gap-1.5 ml-1">
                      {{ error.message }}
                    </p>
                  }
                }
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                  >Duration (Min)</label
                >
                <div class="relative">
                  <span
                    class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg"
                    >timer</span
                  >
                  <input
                    [formField]="serviceForm.durationMinutes"
                    type="number"
                    placeholder="45"
                    class="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl transition-all font-bold text-slate-700 outline-none"
                  />
                  <div>
                    @if (
                      serviceForm().touched() && serviceForm().dirty() && serviceForm().invalid()
                    ) {
                      @for (error of serviceForm.durationMinutes().errors(); track $index) {
                        <p
                          class="text-[11px] font-bold text-rose-500 flex items-center gap-1.5 ml-1"
                        >
                          {{ error.message }}
                        </p>
                      }
                    }
                  </div>
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1"
                  >Price ($)</label
                >
                <div class="relative">
                  <span
                    class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg"
                    >payments</span
                  >
                  <input
                    [formField]="serviceForm.price"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    class="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl transition-all font-bold text-slate-700 outline-none"
                  />
                  <div>
                    @if (
                      serviceForm().touched() && serviceForm().dirty() && serviceForm().invalid()
                    ) {
                      @for (error of serviceForm.price().errors(); track $index) {
                        <p
                          class="text-[11px] font-bold text-rose-500 flex items-center gap-1.5 ml-1"
                        >
                          {{ error.message }}
                        </p>
                      }
                    }
                  </div>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3 pt-6">
              @if (!isEditMode()) {
                <button
                (click)="resetForm()"
                type="button"
                class="flex-1 px-6 py-4 text-red-500 font-bold hover:bg-red-100 rounded-2xl transition-colors"
              >
                Reset
              </button>
              }
              <button
                (click)="Service()"
                type="button"
                class="flex-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 rounded-2xl shadow-lg shadow-emerald-200 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span class="material-symbols-outlined">check_circle</span>
                {{ isEditMode() ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  imports: [CommonModule, FormField, DoctorServiceList],
})
export class DoctorService implements OnInit {
  private readonly store = inject(Store);
  protected readonly services = this.store.selectSignal(serviceFeature.selectServices);

  isModalOpen = false;
  isEditMode = signal<boolean>(false);

  serviceModel = signal<IService>({
    serviceId: 0,
    description: '',
    durationMinutes: 0,
    serviceName: '',
    price: 0,
  });

  serviceForm = form(this.serviceModel, (rootPath) => {
    required(rootPath.serviceName, { message: 'Service name is required' });
    required(rootPath.description, { message: 'Description is required' });
    required(rootPath.durationMinutes, { message: 'Duration is required' });
    required(rootPath.price, { message: 'Price is required' });
    min(rootPath.price, 10, { message: 'Price must be greater than 10' });
    min(rootPath.durationMinutes, 15, { message: 'Duration must be at least 15 minute' });
  });

  editService(service: IService) {
    this.isEditMode.set(true);
    this.serviceModel.set(service);
    this.openModal();
  }

  Service() {
    if (this.serviceForm().valid()) {
      const value = this.serviceForm().value();
      this.isEditMode()
        ? this.store.dispatch(serviceActions.updateService({ service: value }))
        : this.store.dispatch(serviceActions.addService({ service: value }));
      this.closeModal();
      this.resetForm();
    } else {
      console.log('Form is invalid');
    }
  }

  ngOnInit(): void {
    this.store.dispatch(serviceActions.loadService());
  }

  openModal() {
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
    this.isEditMode.set(false);
    this.resetForm();
  }
  resetForm() {
    this.isEditMode.set(false);
    this.serviceModel.set({
      serviceId: 0,
      description: '',
      durationMinutes: 0,
      serviceName: '',
      price: 0,
    });
  }
}