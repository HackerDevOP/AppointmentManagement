export const ROLE = {
    ADMIN: 'admin',
    PROVIDER: 'provider',
    CLIENT: 'client',
    DOCTOR: 'doctor'
};

export const APPOINTMENT_STATUS = {
    SCHEDULED: 'scheduled',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    NO_SHOW: 'no-show'
};


export const Base_API = 'https://localhost:7164/api';

export const EndPoints = {
    Appointments: '/Appointments',
    Availabilitys: '/Availabilitys',
    Services: '/Services',
    Users: '/Users',
    Auth: '/Auth'
}

export const userKey = 'jwtKey'