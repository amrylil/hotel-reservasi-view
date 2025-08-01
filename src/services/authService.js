const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

/**
 * Mengirimkan permintaan login ke API.
 * @param {string} email - Email pengguna.
 * @param {string} password - Password pengguna.
 * @returns {Promise<object>} Data pengguna jika berhasil.
 * @throws {Error} Jika login gagal.
 */
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Login failed. Please check your credentials."
    );
  }

  return data;
};

export const registerUser = async (name, email, password) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed. Please try again.");
  }

  // Simpan token & user ke localStorage (opsional, tapi umum dilakukan)
  if (data.data.accessToken) {
    localStorage.setItem("token", data.data.accessToken);
  }
  if (data.data.user) {
    localStorage.setItem("user", JSON.stringify(data.data.user));
  }

  return data;
};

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
