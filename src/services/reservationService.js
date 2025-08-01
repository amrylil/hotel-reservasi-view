const API_BASE_URL = import.meta.env.VITE_API_URL;

export const getReservationById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/api/reservations/${id}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch reservation data.");
  const json = await res.json();
  return json.data;
};

export const checkPaymentStatus = async (id) => {
  const res = await fetch(`${API_BASE_URL}/api/payment/manual-check/${id}`, {
    credentials: "include",
  });
  const result = await res.json();
  if (!res.ok && res.status !== 404) {
    throw new Error(result.message || "Failed to check status.");
  }
  return result;
};

export const initiatePayment = async (reservationId) => {
  const res = await fetch(`${API_BASE_URL}/api/payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ reservationId }),
  });
  if (!res.ok) throw new Error((await res.json()).message);
  const { data } = await res.json();
  return data;
};

export const getMyReservations = async () => {
  const res = await fetch(`${API_BASE_URL}/api/reservations/my`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch reservations");
  const json = await res.json();
  return json.data || [];
};

export const createReservation = async (reservationData) => {
  const res = await fetch(`${API_BASE_URL}/api/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(reservationData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Reservation failed");
  return data;
};

export const getAllReservations = async () => {
  const response = await fetch(`${API_BASE_URL}/api/reservations`, {
    credentials: "include",
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || `HTTP error! Status: ${response.status}`);
  }
  if (result.status === "success" && Array.isArray(result.data)) {
    return result.data.map((r) => ({ ...r, status: r.status || "Confirmed" }));
  }
  throw new Error("Invalid data format received from API.");
};
