import api from "./axios";

/* ---------------- Auth ---------------- */
export const authApi = {
  login: (credentials) => api.post("/auth/login", credentials),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
  changePassword: (data) => api.put("/auth/change-password", data),
};

/* ---------------- About ---------------- */
export const aboutApi = {
  get: () => api.get("/about"),
  update: (formData) =>
    api.put("/about", formData, { headers: { "Content-Type": "multipart/form-data" } }),
};

/* ---------------- Qualifications ---------------- */
export const qualificationApi = {
  list: () => api.get("/qualifications"),
  create: (data) => api.post("/qualifications", data),
  update: (id, data) => api.put(`/qualifications/${id}`, data),
  remove: (id) => api.delete(`/qualifications/${id}`),
};

/* ---------------- Skills ---------------- */
export const skillApi = {
  list: () => api.get("/skills"),
  create: (data) => api.post("/skills", data),
  update: (id, data) => api.put(`/skills/${id}`, data),
  remove: (id) => api.delete(`/skills/${id}`),
};

/* ---------------- Certificates ---------------- */
export const certificateApi = {
  list: () => api.get("/certificates"),
  create: (formData) =>
    api.post("/certificates", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, formData) =>
    api.put(`/certificates/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }),
  remove: (id) => api.delete(`/certificates/${id}`),
};

/* ---------------- Projects ---------------- */
export const projectApi = {
  list: (params) => api.get("/projects", { params }),
  create: (formData) =>
    api.post("/projects", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, formData) =>
    api.put(`/projects/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }),
  remove: (id) => api.delete(`/projects/${id}`),
};

/* ---------------- Resume ---------------- */
export const resumeApi = {
  get: () => api.get("/resume"),
  upload: (formData) =>
    api.post("/resume", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  remove: () => api.delete("/resume"),
};

/* ---------------- Contact ---------------- */
export const contactApi = {
  getInfo: () => api.get("/contact/info"),
  updateInfo: (data) => api.put("/contact/info", data),
  sendMessage: (data) => api.post("/contact/message", data),
  listMessages: () => api.get("/contact/messages"),
  updateMessageStatus: (id, read) => api.patch(`/contact/messages/${id}`, { read }),
  removeMessage: (id) => api.delete(`/contact/messages/${id}`),
  dashboardStats: () => api.get("/contact/dashboard-stats"),
};
