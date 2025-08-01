const API_BASE_URL = import.meta.env.VITE_API_URL;

export const getRooms = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/rooms`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const json = await response.json();
    return json.data || [];
  } catch (error) {
    console.error("Failed to fetch rooms:", error);

    return [];
  }
};

export const getRoomById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/api/rooms/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch room details.");
  }
  const json = await res.json();
  return json.data;
};

/**
 * Mengambil kamar yang tersedia berdasarkan tanggal check-in dan check-out.
 * @param {string} checkIn - Tanggal check-in (format YYYY-MM-DD).
 * @param {string} checkOut - Tanggal check-out (format YYYY-MM-DD).
 * @returns {Promise<Array>} Array dari objek kamar yang tersedia.
 */
export const getAvailableRooms = async (checkIn, checkOut) => {
  const apiUrl = `${API_BASE_URL}/api/rooms/available?check_in=${checkIn}&check_out=${checkOut}`;
  const res = await fetch(apiUrl);

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Error: Terjadi kesalahan ${res.status}`);
  }

  return data;
};

export const createRoom = async (roomData) => {
  const response = await fetch(`${API_BASE_URL}/api/rooms`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(roomData),
  });
  if (!response.ok) throw new Error("Failed to create room");
  const savedRoom = await response.json();
  return savedRoom.data;
};

/**
 * Memperbarui data kamar yang sudah ada.
 * @param {string} id - ID kamar yang akan diperbarui.
 * @param {object} roomData - Data baru untuk kamar.
 * @returns {Promise<object>} Data kamar yang berhasil diperbarui.
 */
export const updateRoom = async (id, roomData) => {
  const response = await fetch(`${API_BASE_URL}/api/rooms/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(roomData),
  });
  if (!response.ok) throw new Error("Failed to update room");
  const updatedRoom = await response.json();
  return updatedRoom.data;
};

/**
 * Menghapus kamar berdasarkan ID.
 * @param {string} id - ID kamar yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteRoom = async (id) => {
  const response = await fetch(`${API_BASE_URL}/api/rooms/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete room");
  }
};
