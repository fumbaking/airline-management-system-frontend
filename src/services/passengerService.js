import api from "../api/api";

export const getAllPassengers = () => api.get("/passengers/all");
export const createPassenger = (data) => api.post("/passengers/save", data);
export const updatePassenger = (id, data) => api.put(`/passengers/update/${id}`, data);
export const deletePassenger = (id) => api.delete(`/passengers/delete/${id}`);
export const searchByLastName = (lastName) => api.get("/passengers/by-last-name", { params: { lastName } });
