import { Component, signal } from '@angular/core';
import { IAppointment, IUser } from '../../models/models';
import { form, required, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-appointment-new',
  template: `
    <div class="min-h-screen bg-background p-4 md:p-8 font-body">
      <form
        class="max-w-4xl mx-auto bg-surface-container-lowest rounded-lg shadow-sm border border-outline-variant overflow-hidden"
      >
        <div class="bg-primary p-6">
          <h2 class="text-on-primary font-headline text-2xl font-bold">New Appointment</h2>
          <p class="text-on-primary/80 text-sm">
            Create a session and register client details simultaneously.
          </p>
        </div>

        <div class="p-6 md:p-10 space-y-10">
          <section>
            <div class="flex items-center gap-2 mb-6">
              <div class="w-2 h-6 bg-secondary rounded-full"></div>
              <h3 class="font-headline text-xl text-on-surface font-semibold">Schedule Details</h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="flex col-span-3 gap-6 justify-between">
                <div class="w-full">
                  <label class="block text-sm font-label text-on-surface-variant mb-2"
                    >Provider ID</label
                  >
                  <input
                    type="number"
                    [formField]="form.providerId"
                    class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div class="w-full">
                  <label class="block text-sm font-label text-on-surface-variant mb-2"
                    >Service ID</label
                  >
                  <input
                    type="number"
                    [formField]="form.serviceId"
                    class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div class="w-full">
                  <label class="block text-sm font-label text-on-surface-variant mb-2"
                    >Client ID</label
                  >
                  <input
                    type="number"
                    [formField]="form.clientId"
                    class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-label text-on-surface-variant mb-2">Date</label>
                <input
                  type="date"
                  [formField]="form.appointmentDate"
                  class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 outline-none focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-sm font-label text-on-surface-variant mb-2">Start</label>
                <input
                  type="time"
                  [formField]="form.startTime"
                  class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-label text-on-surface-variant mb-2">End</label>
                <input
                  type="time"
                  [formField]="form.endTime"
                  class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 outline-none"
                />
              </div>
            </div>
          </section>

          <hr class="border-outline-variant" />

          <section>
            <div class="flex items-center gap-2 mb-6">
              <div class="w-2 h-6 bg-tertiary rounded-full"></div>
              <h3 class="font-headline text-xl text-on-surface font-semibold">
                Client Information
              </h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="md:col-span-2">
                <label class="block text-sm font-label text-on-surface-variant mb-2"
                  >Full Name</label
                >
                <input
                  type="text"
                  placeholder="John Doe"
                  class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label class="block text-sm font-label text-on-surface-variant mb-2"
                  >Email Address</label
                >
                <input
                  type="email"
                  placeholder="john@example.com"
                  class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-label text-on-surface-variant mb-2"
                  >Phone Number</label
                >
                <input
                  type="tel"
                  placeholder="+1..."
                  class="w-full bg-surface-container-low border border-outline rounded-default px-4 py-3 outline-none"
                />
              </div>
            </div>
          </section>

          <div class="flex justify-end gap-4 pt-6">
            <button
              type="button"
              class="px-6 py-3 text-secondary font-semibold hover:bg-secondary-container/30 rounded-default transition-colors"
            >
              Save Draft
            </button>
            <button
              type="button"
              (click)="onAppointment()"
              class="bg-tertiary text-white px-10 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-200 hover:bg-primary-dim hover:-translate-y-1 transition-all active:scale-95"
            >
              Confirm Appointment
            </button>
          </div>
        </div>
      </form>
    </div>
  `,
  imports: [FormField],
})
export class AppointmentNew {
  protected readonly appointmentModel = signal<IAppointment>({
  appointmentId: 0,
  clientId: 0,
  providerId: 0,
  serviceId: 0,
  appointmentDate: new Date(),
  startTime: '',
  endTime: '',
  status: 'pending',
  createdAt: new Date()
});

  protected readonly form = form(this.appointmentModel, (rootPath) => {
    required(rootPath.clientId, { message: 'Client ID is required' });
    required(rootPath.providerId, { message: 'Provider ID is required' });
    required(rootPath.serviceId, { message: 'Service ID is required' });
    required(rootPath.appointmentDate, { message: 'Appointment Date is required' });
    required(rootPath.startTime, { message: 'Start Time is required' });
    required(rootPath.endTime, { message: 'End Time is required' });
    required(rootPath.status, { message: 'Status is required' });
  });

  protected onAppointment() {
    if (this.form().valid()) {
      const value = this.form().value();
      console.log(value);
    } else {
      console.log('Form is invalid');
    }
  }
}
