const servicesData = [
  {
    icon: "🛎️",
    title: "24/7 Concierge",
    desc: "Round-the-clock assistance for all your needs",
  },
  {
    icon: "🚐",
    title: "Airport Transfer",
    desc: "Complimentary pickup and drop-off service",
  },
  {
    icon: "🧹",
    title: "Housekeeping",
    desc: "Daily cleaning and turndown service",
  },
  {
    icon: "👨‍💼",
    title: "Business Center",
    desc: "Fully equipped facilities for business travelers",
  },
];

export const Services = () => (
  <section className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Premium <span className="text-orange-400">Services</span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Our dedicated team ensures every aspect of your stay exceeds
          expectations
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {servicesData.map((service, index) => (
          <div key={index} className="text-center group">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <span className="text-3xl">{service.icon}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
