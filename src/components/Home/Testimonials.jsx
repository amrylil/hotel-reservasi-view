const testimonialsData = [
  {
    rating: "⭐⭐⭐⭐⭐",
    text: "Absolutely incredible experience! The staff went above and beyond to make our anniversary special. The room was stunning and the service was impeccable.",
    name: "Ahmad & Sari",
    room: "Honeymoon Suite",
    initials: "AS",
  },
  {
    rating: "⭐⭐⭐⭐⭐",
    text: "Perfect location, amazing amenities, and the most friendly staff. Our family vacation was everything we hoped for and more. Can't wait to come back!",
    name: "Maria's Family",
    room: "Family Suite",
    initials: "MF",
  },
  {
    rating: "⭐⭐⭐⭐⭐",
    text: "Business trip turned into a luxury experience. The business center was well-equipped and the spa helped me unwind after long meetings. Highly recommended!",
    name: "Robert Kim",
    room: "Executive Room",
    initials: "RK",
  },
];

export const Testimonials = () => (
  <section className="py-20 bg-gradient-to-br from-slate-900/30 via-slate-800/20 to-slate-900/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          What Our <span className="text-orange-400">Guests Say</span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Real experiences from our valued guests who have made memories with us
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 hover:scale-105 transition-all duration-300"
          >
            <div className="text-yellow-400 mb-6 text-xl">
              {testimonial.rating}
            </div>
            <p className="text-gray-300 mb-8 italic text-lg leading-relaxed">
              "{testimonial.text}"
            </p>
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                <span className="text-white font-bold text-lg">
                  {testimonial.initials}
                </span>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">
                  {testimonial.name}
                </h4>
                <p className="text-orange-400 text-sm font-medium">
                  {testimonial.room}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
