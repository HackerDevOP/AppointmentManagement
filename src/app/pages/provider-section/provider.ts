import { Component } from '@angular/core';
import { Availability } from '../availability/availability';
import { DoctorService } from '../doctor-service/doctor-service';

@Component({
  selector: 'app-provider',
  template: `
    <div class="grid gap-10 grid-cols-2">
      <div>
        <app-availablity />
      </div>
      <div>
        <app-doctor-service />
      </div>
    </div>
  `,
  imports: [Availability, DoctorService],
})
export class Provider{
   
  
}
