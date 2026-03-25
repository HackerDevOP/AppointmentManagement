import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'timeOnly' })
export class TimeStringPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    // Simply takes "12:00:00" and returns "12:00" or performs custom logic
    const parts = value.split(':');
    return `${parts[0]}:${parts[1]}`; 
  }
}