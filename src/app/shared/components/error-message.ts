import { Component, input } from '@angular/core';
import { IAppointment } from '../../models/models';

@Component({
  selector: 'app-error-message',
  template: ` <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;family=Be+Vietnam+Pro:wght@300;400;500;600&amp;display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
          rel="stylesheet"
        />        
        <style>
          .material-symbols-outlined {
            font-variation-settings:
              'FILL' 0,
              'wght' 400,
              'GRAD' 0,
              'opsz' 24;
          }
          body {
            background-color: #f9f6f6;
            font-family: 'Be Vietnam Pro', sans-serif;
          }
          h1,
          h2,
          h3,
          .font-headline {
            font-family: 'Plus Jakarta Sans', sans-serif;
          }
          .glass-panel {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(20px);
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #fec4dd;
            border-radius: 10px;
          }
        </style>
      </head>
      <body
        class="text-on-surface antialiased p-4 md:p-10 min-h-screen flex items-center justify-center"
      >
        <main class="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <!-- Left Column: Form Sections -->
          <div class="lg:col-span-8 flex flex-col gap-10">
            <!-- Header Section -->
            <header class="flex flex-col gap-2">
              <span
                class="text-primary font-semibold tracking-widest text-[0.6875rem] uppercase label-sm"
                >Reservation Portal</span
              >
              <h1 class="text-5xl font-extrabold tracking-tighter text-on-surface leading-tight">
                Book Your <span class="text-primary-dim italic">Aura</span> Session
              </h1>
              <p class="text-on-surface-variant max-w-lg leading-relaxed">
                Experience a curated escape designed for your unique needs. Select your profile,
                service, and preferred window below.
              </p>
            </header>
            <!-- Section 1: Client Selection -->
            <section class="flex flex-col gap-6">
              <div class="flex items-center gap-4">
                <span
                  class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold"
                  >01</span
                >
                <h2 class="text-2xl font-bold tracking-tight">Client Information</h2>
              </div>
              <div class="relative">
                <input
                  class="w-full bg-surface-container-lowest border-none rounded-xl px-6 py-4 shadow-sm focus:ring-2 focus:ring-primary-fixed-dim transition-all text-sm outline-none"
                  placeholder="Search for your client profile..."
                  type="text"
                />
                <span
                  class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
                  >search</span
                >
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Client Card 1 (Selected) -->
                <div
                  class="p-6 rounded-xl bg-surface-container-lowest shadow-[0_20px_50px_rgba(248,200,220,0.3)] border-2 border-primary-container flex items-center gap-4 cursor-pointer"
                >
                  <div
                    class="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden"
                  >
                    <img
                      alt="Profile"
                      class="w-full h-full object-cover"
                      data-alt="Portrait of a smiling young woman"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4vxNOZUCwD1RKP4vChM8hbR0WLYXF7bNhEaQKuWvpi--YsdQNzVwZYvPcTVabJB8SQ51OEuUZavWSkx5D_fSOYyPrJds8B5UlMl37fDYwlGiPLS8rfBZIytxklFIyeyCkblatl6YKpL6CipSke-Ra0sG_72pAW-w1y7yYdCexI94F91V3QND9zr9Sk47_aOMMJFqfviESIzS2irvf0wVg-N1iJlVAqjYOmlDH5k6E95EoEcs8J9WTBxuc5I7KPXpuIexu4orx1wIy"
                    />
                  </div>
                  <div>
                    <p class="font-bold text-on-surface">Elena Rosewood</p>
                    <p class="text-xs text-on-surface-variant">V.I.P. Member • 12 Visits</p>
                  </div>
                  <span
                    class="material-symbols-outlined ml-auto text-primary"
                    style="font-variation-settings: 'FILL' 1;"
                    >check_circle</span
                  >
                </div>
                <!-- Client Card 2 -->
                <div
                  class="p-6 rounded-xl bg-surface-container-lowest hover:bg-surface-container-low transition-colors flex items-center gap-4 cursor-pointer"
                >
                  <div
                    class="w-14 h-14 rounded-full bg-tertiary-fixed-dim flex items-center justify-center"
                  >
                    <span class="material-symbols-outlined text-tertiary text-2xl">person</span>
                  </div>
                  <div>
                    <p class="font-bold text-on-surface">New Guest</p>
                    <p class="text-xs text-on-surface-variant">Create a fresh profile</p>
                  </div>
                </div>
              </div>
            </section>
            <!-- Section 2: Service Type -->
            <section class="flex flex-col gap-6">
              <div class="flex items-center gap-4">
                <span
                  class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold"
                  >02</span
                >
                <h2 class="text-2xl font-bold tracking-tight">Select Service</h2>
              </div>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <button
                  class="flex flex-col items-center gap-3 p-6 rounded-xl bg-white border-none shadow-sm hover:shadow-md transition-all group"
                >
                  <div
                    class="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center group-hover:bg-primary-container transition-colors"
                  >
                    <span
                      class="material-symbols-outlined text-rose-400 group-hover:text-on-primary-container"
                      >spa</span
                    >
                  </div>
                  <span class="text-sm font-semibold text-on-surface">Facial Glow</span>
                </button>
                <button
                  class="flex flex-col items-center gap-3 p-6 rounded-xl bg-linear-to-br from-primary-container to-secondary-container border-none shadow-md transition-all"
                >
                  <div class="w-12 h-12 rounded-full bg-white/50 flex items-center justify-center">
                    <span
                      class="material-symbols-outlined text-on-primary-container"
                      style="font-variation-settings: 'FILL' 1;"
                      >shutter_speed</span
                    >
                  </div>
                  <span class="text-sm font-bold text-on-primary-container">Luxury Style</span>
                </button>
                <button
                  class="flex flex-col items-center gap-3 p-6 rounded-xl bg-white border-none shadow-sm hover:shadow-md transition-all group"
                >
                  <div
                    class="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center group-hover:bg-secondary-container transition-colors"
                  >
                    <span
                      class="material-symbols-outlined text-purple-400 group-hover:text-on-secondary-container"
                      >content_cut</span
                    >
                  </div>
                  <span class="text-sm font-semibold text-on-surface">Precision Cut</span>
                </button>
                <button
                  class="flex flex-col items-center gap-3 p-6 rounded-xl bg-white border-none shadow-sm hover:shadow-md transition-all group"
                >
                  <div
                    class="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center group-hover:bg-primary-container transition-colors"
                  >
                    <span
                      class="material-symbols-outlined text-pink-400 group-hover:text-on-primary-container"
                      >palette</span
                    >
                  </div>
                  <span class="text-sm font-semibold text-on-surface">Artistic Color</span>
                </button>
                <button
                  class="flex flex-col items-center gap-3 p-6 rounded-xl bg-white border-none shadow-sm hover:shadow-md transition-all group"
                >
                  <div
                    class="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center group-hover:bg-surface-container transition-colors"
                  >
                    <span
                      class="material-symbols-outlined text-stone-400 group-hover:text-on-surface"
                      >wash</span
                    >
                  </div>
                  <span class="text-sm font-semibold text-on-surface">Relax Therapy</span>
                </button>
                <button
                  class="flex flex-col items-center gap-3 p-6 rounded-xl bg-white border-none shadow-sm hover:shadow-md transition-all group"
                >
                  <div
                    class="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center group-hover:bg-primary-container transition-colors"
                  >
                    <span
                      class="material-symbols-outlined text-rose-300 group-hover:text-on-primary-container"
                      >more_horiz</span
                    >
                  </div>
                  <span class="text-sm font-semibold text-on-surface">Custom Treat</span>
                </button>
              </div>
            </section>
            <!-- Section 3: Calendar & Time -->
            <section class="flex flex-col gap-6">
              <div class="flex items-center gap-4">
                <span
                  class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold"
                  >03</span
                >
                <h2 class="text-2xl font-bold tracking-tight">Date &amp; Time</h2>
              </div>
              <div
                class="bg-surface-container-lowest p-8 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <!-- Custom Mini Calendar -->
                <div class="flex flex-col gap-4">
                  <div class="flex justify-between items-center mb-2">
                    <span class="font-bold text-lg">October 2024</span>
                    <div class="flex gap-2">
                      <button
                        class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
                      >
                        <span class="material-symbols-outlined text-sm">chevron_left</span>
                      </button>
                      <button
                        class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
                      >
                        <span class="material-symbols-outlined text-sm">chevron_right</span>
                      </button>
                    </div>
                  </div>
                  <div
                    class="grid grid-cols-7 text-center text-[0.6875rem] font-bold text-on-surface-variant tracking-wider uppercase mb-2"
                  >
                    <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span
                    ><span>Sa</span><span>Su</span>
                  </div>
                  <div class="grid grid-cols-7 gap-2">
                    <!-- Placeholder days -->
                    <div
                      class="h-10 flex items-center justify-center text-on-surface-variant/30 text-sm"
                    >
                      28
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-on-surface-variant/30 text-sm"
                    >
                      29
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-on-surface-variant/30 text-sm"
                    >
                      30
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      1
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      2
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm bg-primary text-on-primary rounded-full font-bold shadow-md"
                    >
                      3
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      4
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      5
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      6
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      7
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      8
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      9
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors"
                    >
                      10
                    </div>
                    <div
                      class="h-10 flex items-center justify-center text-sm hover:bg-primary-container/20 rounded-full cursor-pointer transition-colors text-primary font-bold"
                    >
                      11
                    </div>
                  </div>
                </div>
                <!-- Time Slots -->
                <div class="flex flex-col gap-4">
                  <span class="font-bold text-lg">Available Windows</span>
                  <div
                    class="grid grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-2 custom-scrollbar"
                  >
                    <button
                      class="py-3 px-4 rounded-full border border-primary-container text-primary font-semibold text-sm hover:bg-primary-container transition-all"
                    >
                      09:00 AM
                    </button>
                    <button
                      class="py-3 px-4 rounded-full border border-primary-container text-primary font-semibold text-sm hover:bg-primary-container transition-all"
                    >
                      10:30 AM
                    </button>
                    <button
                      class="py-3 px-4 rounded-full bg-primary text-on-primary font-bold text-sm shadow-md"
                    >
                      12:00 PM
                    </button>
                    <button
                      class="py-3 px-4 rounded-full border border-primary-container text-primary font-semibold text-sm hover:bg-primary-container transition-all"
                    >
                      01:30 PM
                    </button>
                    <button
                      class="py-3 px-4 rounded-full border border-primary-container text-primary font-semibold text-sm hover:bg-primary-container transition-all"
                    >
                      03:00 PM
                    </button>
                    <button
                      class="py-3 px-4 rounded-full border border-primary-container text-primary font-semibold text-sm hover:bg-primary-container transition-all"
                    >
                      04:30 PM
                    </button>
                    <button
                      class="py-3 px-4 rounded-full border border-primary-container text-primary font-semibold text-sm opacity-30 cursor-not-allowed"
                    >
                      06:00 PM
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <!-- Right Column: Sidebar Summary -->
          <aside class="lg:col-span-4 sticky top-10 flex flex-col gap-8">
            <div
              class="bg-surface-container-lowest p-8 rounded-xl shadow-[0_40px_100px_rgba(248,200,220,0.5)] border border-primary-container/20 flex flex-col gap-8 relative overflow-hidden"
            >
              <!-- Soft Glow Decoration -->
              <div
                class="absolute -top-10 -right-10 w-32 h-32 bg-secondary-container/30 rounded-full blur-3xl"
              ></div>
              <h3 class="text-2xl font-bold tracking-tight text-on-surface">Appointment Summary</h3>
              <div class="flex flex-col gap-6">
                <div class="flex items-start gap-4">
                  <div
                    class="w-10 h-10 rounded-full bg-primary-fixed-dim flex items-center justify-center shrink-0"
                  >
                    <span class="material-symbols-outlined text-on-primary-fixed-variant text-sm"
                      >person</span
                    >
                  </div>
                  <div>
                    <p
                      class="text-[0.6875rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1"
                    >
                      Client
                    </p>
                    <p class="font-semibold">Elena Rosewood</p>
                  </div>
                </div>
                <div class="flex items-start gap-4">
                  <div
                    class="w-10 h-10 rounded-full bg-secondary-fixed-dim flex items-center justify-center shrink-0"
                  >
                    <span class="material-symbols-outlined text-on-secondary-fixed-variant text-sm"
                      >auto_awesome</span
                    >
                  </div>
                  <div>
                    <p
                      class="text-[0.6875rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1"
                    >
                      Service
                    </p>
                    <p class="font-semibold">Luxury Style Package</p>
                  </div>
                </div>
                <div class="flex items-start gap-4">
                  <div
                    class="w-10 h-10 rounded-full bg-tertiary-fixed-dim flex items-center justify-center shrink-0"
                  >
                    <span class="material-symbols-outlined text-on-tertiary-fixed-variant text-sm"
                      >calendar_month</span
                    >
                  </div>
                  <div>
                    <p
                      class="text-[0.6875rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1"
                    >
                      When
                    </p>
                    <p class="font-semibold">Oct 3, 2024 at 12:00 PM</p>
                  </div>
                </div>
              </div>
              <div class="pt-8 border-t border-dashed border-outline-variant/30">
                <div class="flex justify-between items-center mb-6">
                  <span class="text-on-surface-variant font-medium">Estimated Total</span>
                  <span class="text-3xl font-extrabold text-on-surface">$145.00</span>
                </div>
                <button
                  class="w-full py-5 rounded-full bg-linear-to-r from-primary-container to-secondary-container text-on-primary-container font-extrabold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  Confirm Booking
                  <span class="material-symbols-outlined">arrow_forward</span>
                </button>
                <p
                  class="text-[0.6875rem] text-center text-on-surface-variant/60 mt-4 leading-relaxed"
                >
                  By confirming, you agree to our 24-hour <br />soft-cancellation policy.
                </p>
              </div>
            </div>
            <!-- Promotion / Status Card -->
            <div
              class="bg-primary/5 p-6 rounded-xl border border-primary/10 flex items-center gap-4"
            >
              <div class="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <span
                  class="material-symbols-outlined text-primary"
                  style="font-variation-settings: 'FILL' 1;"
                  >loyalty</span
                >
              </div>
              <div>
                <p class="font-bold text-sm text-primary">Member Perk</p>
                <p class="text-xs text-on-surface-variant leading-snug">
                  Elena, you're 2 visits away from a complimentary glow-up session!
                </p>
              </div>
            </div>
          </aside>
        </main>
      </body>`,
  imports: [],
})
export class ErrorMessages {
  error = input<IAppointment[]>();
}
