import API from './api';

export const createBooking    = (data) => API.post('/bookings', data).then(r => r.data);
export const getMyBookings    = ()     => API.get('/bookings').then(r => r.data);
export const getBookingById   = (id)   => API.get(`/bookings/${id}`).then(r => r.data);
export const cancelBooking    = (id)   => API.delete(`/bookings/${id}`).then(r => r.data);
export const getAllBookings    = ()     => API.get('/bookings/all').then(r => r.data);

export const getTicketByBookingId = (bookingId) =>
  API.get(`/tickets/booking/${bookingId}`).then(r => r.data);

// Analytics
export const getDashboardStats  = () => API.get('/analytics/dashboard').then(r => r.data);
export const getCrowdPrediction = (templeId) =>
  API.get(`/analytics/crowd/${templeId}`).then(r => r.data);
