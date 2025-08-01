const amenitiesData = [
  {
    icon: "🌐",
    title: "Free WiFi",
    desc: "Stay connected with high-speed internet throughout the property. Perfect for business travelers and social media enthusiasts.",
  },
  {
    icon: "🚗",
    title: "Secure Parking",
    desc: "Safe and secure parking space available for all guests. 24/7 surveillance and valet service available.",
  },
  {
    icon: "💪",
    title: "Fitness Center",
    desc: "State-of-the-art gym facilities with modern equipment to keep you active during your stay.",
  },
  {
    icon: "🏊",
    title: "Swimming Pool",
    desc: "Relax and unwind in our beautiful outdoor pool with stunning views and poolside service.",
  },
  {
    icon: "🍽️",
    title: "Fine Dining",
    desc: "Experience culinary excellence at our award-winning restaurant featuring international and local cuisine.",
  },
  {
    icon: "🧘",
    title: "Spa & Wellness",
    desc: "Rejuvenate your body and mind at our luxurious spa with professional treatments and therapies.",
  },
];

export const Amenities = () => (
  <section className="py-20 bg-gradient-to-br from-slate-900/30 via-slate-800/20 to-slate-900/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          World-Class <span className="text-orange-400">Amenities</span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Enjoy exceptional facilities designed to make your stay unforgettable
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {amenitiesData.map((amenity, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center hover:bg-white/15 hover:scale-105 transition-all duration-300 group"
          >
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
              {amenity.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors duration-300">
              {amenity.title}
            </h3>
            <p className="text-gray-300 leading-relaxed">{amenity.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
