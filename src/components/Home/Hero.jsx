import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [searchError, setSearchError] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      setSearchError("Silakan pilih tanggal check-in dan check-out.");
      setTimeout(() => setSearchError(""), 3000);
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setSearchError("Tanggal check-out harus setelah tanggal check-in.");
      setTimeout(() => setSearchError(""), 3000);
      return;
    }
    setSearchError("");
    navigate(
      `/search-results?check_in=${checkIn}&check_out=${checkOut}&guests=${guests}`
    );
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('/images/banner.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="absolute inset-0 z-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Experience
            <span className="block bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent mt-2 animate-pulse">
              Luxury Redefined
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
            Discover unparalleled comfort and elegance in the heart of paradise.
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Where every moment becomes a cherished memory.
          </p>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 w-full max-w-6xl px-4">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:bg-white/15">
          {searchError && (
            <div className="mb-4 text-center bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 rounded-lg transition-opacity duration-300">
              {searchError}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            {/* Check-in */}
            <div className="relative">
              <label className="block text-white/90 font-medium mb-2 text-sm uppercase tracking-wide">
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/20 transition-all duration-300 hover:bg-white/15"
              />
            </div>
            {/* Check-out */}
            <div className="relative">
              <label className="block text-white/90 font-medium mb-2 text-sm uppercase tracking-wide">
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/20 transition-all duration-300 hover:bg-white/15"
              />
            </div>
            {/* Guests */}
            <div className="relative">
              <label className="block text-white/90 font-medium mb-2 text-sm uppercase tracking-wide">
                Guests
              </label>
              <div className="relative w-full">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm p-4 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white/20 transition-all duration-300 hover:bg-white/15"
                >
                  <option value="1" className="bg-gray-900 text-white">
                    1 Guest
                  </option>
                  <option value="2" className="bg-gray-900 text-white">
                    2 Guests
                  </option>
                  <option value="3" className="bg-gray-900 text-white">
                    3 Guests
                  </option>
                  <option value="4" className="bg-gray-900 text-white">
                    4 Guests
                  </option>
                  <option value="5" className="bg-gray-900 text-white">
                    5+ Guests
                  </option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white/70">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
            {/* Search Button */}
            <div className="relative flex items-end">
              <button
                onClick={handleSearch}
                className="w-full h-14 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 rounded-xl text-white font-semibold text-lg hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 focus:outline-none focus:ring-4 focus:ring-orange-500/40 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center space-x-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span>Search Rooms</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
