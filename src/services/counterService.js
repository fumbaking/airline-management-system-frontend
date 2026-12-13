import api from "../api/api";

export const getAllCounters = () => api.get("/counters/all");
export const getFreeCounters = () => api.get("/counters/free");
export const createCounter = (data) => api.post("/counters/save", data);
export const updateCounter = (id, data) => api.put(`/counters/update/${id}`, data);
export const deleteCounter = (id) => api.delete(`/counters/delete/${id}`);
