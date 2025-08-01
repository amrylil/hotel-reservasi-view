// src/services/userService.js
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

/**
 * Mengambil semua data pengguna dari API.
 * @returns {Promise<Array>} Array dari objek pengguna.
 */
export const getUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/api/users`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const result = await response.json();
  return result.data || result || [];
};

/**
 * Membuat pengguna baru.
 * @param {object} userData - Data pengguna yang akan dibuat.
 * @returns {Promise<object>} Data pengguna yang berhasil dibuat.
 */
export const createUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to create user.");
  }
  return result.data;
};

/**
 * Memperbarui data pengguna yang sudah ada.
 * @param {string} userId - ID pengguna yang akan diperbarui.
 * @param {object} userData - Data baru untuk pengguna.
 * @returns {Promise<object>} Data pengguna yang berhasil diperbarui.
 */
export const updateUser = async (userId, userData) => {
  const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to update user.");
  }
  return result.data;
};

/**
 * Menghapus pengguna berdasarkan ID.
 * @param {string} userId - ID pengguna yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteUser = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete user.");
  }
};
