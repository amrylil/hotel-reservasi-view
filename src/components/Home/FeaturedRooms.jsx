import { Link } from "react-router-dom";
import { RoomCard } from "./RoomCard";

export const FeaturedRooms = ({ rooms, loading }) => (
  <section className="max-w-6xl mx-auto px-4 py-20">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        Kamar <span className="text-orange-400">Terlaris</span>
      </h2>
      <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
        Discover our most popular rooms, each designed with your comfort and
        luxury in mind
      </p>
    </div>
    {loading ? (
      <div className="text-center py-16">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-orange-500 border-t-transparent"></div>
        <p className="text-gray-400 mt-6 text-lg">
          Loading our beautiful rooms...
        </p>
      </div>
    ) : (
      <div className="grid md:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <RoomCard key={room._id} room={room} />
        ))}
      </div>
    )}
    <div className="text-center mt-16">
      <Link
        to="/rooms"
        className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-10 py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        View All Rooms
      </Link>
    </div>
  </section>
);
