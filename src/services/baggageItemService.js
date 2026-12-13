import api from "../api/api";

export const saveBaggageItem = (flightBookingId, data) => api.post("/baggage-items/save", data, { params: { flightBookingId } });
export const getByPassportNumber = (passportNumber) => api.get(`/baggage-items/passenger/${passportNumber}`);
export const deleteBaggageItem = (id) => api.delete(`/baggage-items/delete/${id}`);
