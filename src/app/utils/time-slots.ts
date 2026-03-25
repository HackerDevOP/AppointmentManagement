export function generateSlots(startStr: string, endStr: string, interval: number) {
    const slots: string[] = [];
    
    // Create date objects for today with the specified times
    let startTime = new Date(`2026-03-24T${startStr}:00`);
    const endTime = new Date(`2026-03-24T${endStr}:00`);

    while (startTime < endTime) {
      // Format time to HH:mm (e.g., "09:00")
      const timeString = startTime.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: false 
      });
      
      slots.push(timeString);

      // Increment by the interval (e.g., 30 minutes)
      startTime = new Date(startTime.getTime() + interval * 60000);
    }

    return slots;
  }