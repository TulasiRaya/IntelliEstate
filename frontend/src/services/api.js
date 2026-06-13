import axios from "axios";

const BASE_URL = "http://localhost:8000";

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err.response?.data?.detail || err.message || "An error occurred");
  }
);

export const authAPI = {
  register: (data)  => api.post("/auth/register", data),
  login:    (data)  => api.post("/auth/login", data),
  getMe:    ()      => api.get("/auth/me"),
};

export const propertyAPI = {
  getAll:     (params) => api.get("/properties/", { params }),
  getById:    (id)     => api.get(`/properties/${id}`),
  create:     (data)   => api.post("/properties/", data),
  update:     (id, d)  => api.put(`/properties/${id}`, d),
  delete:     (id)     => api.delete(`/properties/${id}`),
  getLocations: ()     => api.get("/properties/locations/all"),
  createLocation: (d)  => api.post("/properties/locations/create", d),
};

export const predictAPI = {
  price:      (data) => api.post("/predict/price", data),
  demand:     (data) => api.post("/predict/demand", data),
  roi:        (data) => api.post("/predict/roi", data),
  recommend:  (data) => api.post("/predict/recommend", data),
};

export const analyticsAPI = {
  stats:         ()       => api.get("/analytics/stats"),
  priceTrends:   (city)   => api.get("/analytics/price-trends", { params: { city } }),
  demandTrends:  ()       => api.get("/analytics/demand-trends"),
};

export const adminAPI = {
  getUsers:   () => api.get("/admin/users"),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};

export default api;
