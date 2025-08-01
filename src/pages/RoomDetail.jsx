import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getRoomById } from "../services/roomService";
import { ImageGallery } from "../components/roomDetail/ImageGallery";
import { RoomHeader } from "../components/roomDetail/RoomHeader";
import { FacilitiesList } from "../components/roomDetail/FacilitiesList";
import { BookingCard } from "../components/roomDetail/BookingCard";
import { ContactCard } from "../components/roomDetail/ContactCard";

export default function RoomDetail() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        const data = await getRoomById(id);
        setRoom(data);
      } catch (err) {
        console.error("Failed to fetch room:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading room details...</p>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Room Not Found</h2>
          <p className="text-gray-300 mb-6">
            The room you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            ← Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <RoomHeader
          roomType={room.room_type}
          price={room.price_per_night}
          availability={room.availability}
        />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ImageGallery images={room.images} roomType={room.room_type} />
          </div>
          <div className="space-y-6">
            <FacilitiesList facilities={room.facilities} />
            <BookingCard room={room} />
            <ContactCard />
          </div>
        </div>
      </div>
    </div>
  );
}
