import api from "../api/api";

export const getAllFlightBookings = () => api.get("/flight-bookings/all");
export const getFlightBookingById = (id) => api.get(`/flight-bookings/${id}`);
export const createFlightBooking = (data) => api.post("/flight-bookings/save", data);
export const deleteFlightBooking = (id) => api.delete(`/flight-bookings/delete/${id}`);
export const getByStatus = (status) => api.get("/flight-bookings/by-status", { params: { status } });
export const changeStatus = (id, status) => api.patch(`/flight-bookings/${id}/status`, null, { params: { status } });
export const getBetweenDates = (start, end) => api.get("/flight-bookings/between", { params: { start, end } });
export const getStatsByStatus = () => api.get("/flight-bookings/stats/by-status");
