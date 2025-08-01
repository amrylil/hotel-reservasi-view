import { Link } from "react-router-dom";

export const RoomCard = ({ room }) => (
  <Link
    to={`/rooms/${room._id}`}
    key={room._id}
    className="group rounded-2xl overflow-hidden shadow-xl bg-white/10 backdrop-blur-lg border border-white/20 hover:scale-105 hover:shadow-2xl hover:bg-white/15 transition-all duration-500 block"
  >
    <div className="relative overflow-hidden">
      <img
        src={room.images?.[0] || "/placeholder.jpg"}
        alt={room.room_type}
        className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Popular
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300">
        {room.room_type}
      </h3>
      <p className="text-orange-400 mb-4 text-xl font-bold">
        Rp {room.price_per_night?.toLocaleString()}
        <span className="text-gray-400 text-sm font-normal"> / malam</span>
      </p>
      <ul className="text-gray-300 text-sm space-y-2">
        {room.facilities?.slice(0, 4).map((f, i) => (
          <li key={i} className="flex items-center">
            <span className="text-orange-400 mr-3 text-lg">•</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  </Link>
);
