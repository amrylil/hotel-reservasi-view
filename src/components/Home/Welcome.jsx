import { Link } from "react-router-dom";

export const Welcome = () => (
  <section className="py-20 bg-gradient-to-br from-slate-900/30 via-slate-800/20 to-slate-900/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Welcome to{" "}
            <span className="block text-orange-400 mt-1">Paradise</span>
          </h2>
          <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            Nestled in the heart of nature's beauty, our hotel offers an
            extraordinary escape from the ordinary. With breathtaking views,
            world-class amenities, and unparalleled service, we create moments
            that last a lifetime.
          </p>
          <p className="text-gray-300 mb-8 text-lg leading-relaxed">
            From intimate romantic getaways to family adventures, our carefully
            curated experiences ensure every guest feels the warmth of genuine
            hospitality combined with modern luxury.
          </p>
          <Link
            to="/about"
            className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Learn More About Us
          </Link>
        </div>
        <div className="relative">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="text-center text-white">
              <div className="grid grid-cols-2 gap-8">
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    150+
                  </h3>
                  <p className="text-gray-300 font-medium">Luxury Rooms</p>
                </div>
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    4.9
                  </h3>
                  <p className="text-gray-300 font-medium">Guest Rating</p>
                </div>
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    24/7
                  </h3>
                  <p className="text-gray-300 font-medium">Concierge Service</p>
                </div>
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    10+
                  </h3>
                  <p className="text-gray-300 font-medium">Years Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
