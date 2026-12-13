import api from "../api/api";

export const getAllAgents = () => api.get("/check-in-agents/all");
export const getAgentById = (id) => api.get(`/check-in-agents/${id}`);
export const createAgent = (data) => api.post("/check-in-agents/save", data);
export const updateAgent = (id, data) => api.put(`/check-in-agents/update/${id}`, data);
export const deleteAgent = (id) => api.delete(`/check-in-agents/delete/${id}`);
export const addLanguageToAgent = (agentId, languageId) => api.put(`/check-in-agents/${agentId}/languages/${languageId}`);
export const changeAgentCounter = (agentId, counterNumber) => api.patch(`/check-in-agents/${agentId}/counter`, null, { params: { counterNumber } });
