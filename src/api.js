// =============================
// API client for the existing Express/MongoDB/Nodemailer backend.
// The backend itself is unchanged — this just replaces the old
// fetch() calls that used to live directly inside js/*.js files.
// =============================

const API_BASE = import.meta.env.PROD ? "/api" : (import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api");

async function handleResponse(response) {
  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // response wasn't JSON — keep the default message
    }
    throw new Error(message);
  }
  return response.json();
}

function jsonHeaders() {
  return { "Content-Type": "application/json" };
}

export const paymentsApi = {
  getAll: () => fetch(`${API_BASE}/payments`).then(handleResponse),

  create: (payload) =>
    fetch(`${API_BASE}/payments`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  update: (id, payload) =>
    fetch(`${API_BASE}/payments/${id}`, {
      method: "PUT",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  remove: (id) =>
    fetch(`${API_BASE}/payments/${id}`, { method: "DELETE" }).then(
      handleResponse
    ),
};

export const registrationsApi = {
  getAll: () => fetch(`${API_BASE}/registrations`).then(handleResponse),

  create: (payload) =>
    fetch(`${API_BASE}/registrations`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  update: (id, payload) =>
    fetch(`${API_BASE}/registrations/${id}`, {
      method: "PUT",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  remove: (id) =>
    fetch(`${API_BASE}/registrations/${id}`, { method: "DELETE" }).then(
      handleResponse
    ),
};
