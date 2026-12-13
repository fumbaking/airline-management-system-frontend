import api from "../api/api";

export const getAllLanguages = () => api.get("/languages/all");
export const createLanguage = (data) => api.post("/languages/save", data);
export const updateLanguage = (id, data) => api.put(`/languages/update/${id}`, data);
export const deleteLanguage = (id) => api.delete(`/languages/delete/${id}`);
