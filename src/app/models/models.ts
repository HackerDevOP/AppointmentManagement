// User 
export interface IUser {
  userId: number
  fullName: string
  email: string
  phone: string
  role: string
  createdAt: string
}

// Services
export interface IService {
  serviceId: number
  serviceName: string
  description: string
  durationMinutes: number
  price: number
}

// Availabilitys
export interface IAvailability {
  availabilityId: number
  providerId: number
  dayOfWeek: number
  startTime: string
  endTime: string
}

// Appointments
export interface IAppointment {
  appointmentId: number
  clientId: number | null
  providerId: number | null
  serviceId: number
  appointmentDate: Date
  startTime: string
  endTime: string
  status: string
  createdAt: Date
}

// ResponseIAppointment

 export interface ResponseIAppointment {
  appointmentId: number
  clientId: number
  providerId: number
  serviceId: number
  appointmentDate: Date
  startTime: string
  endTime: string
  status: string
  createdAt: Date
  client_name: string
  provider_name: string
  service_name: string
  service_price: number
}