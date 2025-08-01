// src/components/roomDetail/RoomHeader.jsx
export const RoomHeader = ({ roomType, price, availability }) => (
  <div className="mb-8">
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
        {roomType}
      </h1>
      <div
        className={`px-4 py-2 rounded-full text-sm font-semibold ${
          availability
            ? "bg-green-500/20 text-green-400 border border-green-500/30"
            : "bg-red-500/20 text-red-400 border border-red-500/30"
        }`}
      >
        {availability ? "Available" : "Unavailable"}
      </div>
    </div>
    <p className="text-2xl md:text-3xl font-semibold text-amber-400 mb-2">
      Rp {price?.toLocaleString("id-ID")}
      <span className="text-lg text-gray-300 font-normal"> / malam</span>
    </p>
  </div>
);
