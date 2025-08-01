// src/components/roomDetail/FacilitiesList.jsx
export const FacilitiesList = ({ facilities }) => (
  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
    <h2 className="text-2xl font-semibold mb-4 text-amber-400 flex items-center">
      <svg
        className="w-6 h-6 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      Room Facilities
    </h2>
    <div className="space-y-3">
      {facilities?.map((facility, i) => (
        <div key={i} className="flex items-center text-gray-300">
          <div className="w-2 h-2 bg-amber-400 rounded-full mr-3 flex-shrink-0"></div>
          <span className="text-sm md:text-base">{facility}</span>
        </div>
      ))}
    </div>
  </div>
);
