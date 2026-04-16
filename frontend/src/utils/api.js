import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("bookstore_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("bookstore_token");
      localStorage.removeItem("bookstore_user");
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  register: (data) => API.post("/auth/register", data),
  login: (data) => API.post("/auth/login", data),
};

export const booksAPI = {
  getAll: (params) => API.get("/books", { params }),
  getFeatured: () => API.get("/books/featured"),
  getById: (id) => API.get(`/books/${id}`),
};

export const cartAPI = {
  get: () => API.get("/cart"),
  add: (bookId, quantity = 1) => API.post("/cart/add", { bookId, quantity }),
  update: (bookId, quantity) => API.put("/cart/update", { bookId, quantity }),
  remove: (bookId) => API.delete(`/cart/remove/${bookId}`),
  clear: () => API.delete("/cart/clear"),
  checkout: () => API.post("/cart/checkout"),
};

export default API;
