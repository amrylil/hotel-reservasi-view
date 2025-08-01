// src/components/roomDetail/BookingCard.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createReservation } from "../../services/reservationService";

export const BookingCard = ({ room }) => {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleReservation = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const reservationData = {
        room: room._id,
        check_in: checkIn,
        check_out: checkOut,
      };
      const data = await createReservation(reservationData);
      setMessage({
        type: "success",
        text: "Reservation created successfully!",
      });
      navigate(`/reservations/${data.data._id}`);
    } catch (err) {
      const errorText =
        err.message === "Invalid Token"
          ? "Anda belum login, login terlebih dahulu."
          : err.message;
      setMessage({ type: "error", text: errorText });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/10 backdrop-blur-sm rounded-2xl p-6 border border-amber-500/20">
      <h3 className="text-xl font-semibold mb-4 text-amber-400">
        Ready to Book?
      </h3>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-300">Price per night:</span>
          <span className="text-lg font-semibold text-white">
            Rp {room.price_per_night?.toLocaleString("id-ID")}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-300">Status:</span>
          <span
            className={room.availability ? "text-green-400" : "text-red-400"}
          >
            {room.availability ? "Available Now" : "Currently Unavailable"}
          </span>
        </div>
        {room.availability && (
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Check-in Date
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
                className="w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur p-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Check-out Date
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
                className="w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur p-2 text-white"
              />
            </div>
            <button
              onClick={handleReservation}
              disabled={loading || !checkIn || !checkOut}
              className="w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 bg-amber-500 hover:bg-amber-600 text-white hover:shadow-lg transform hover:scale-105 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Booking..." : "Book Now"}
            </button>
          </div>
        )}
        {!room.availability && (
          <button
            disabled
            className="w-full py-3 px-6 rounded-lg font-semibold bg-gray-600 text-gray-400 cursor-not-allowed"
          >
            Unavailable
          </button>
        )}
        {message && (
          <div
            className={`mt-4 text-sm p-3 rounded-lg border ${
              message.type === "success"
                ? "border-green-500 text-green-300 bg-green-800/20"
                : "border-red-500 text-red-300 bg-red-800/20"
            }`}
          >
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};
