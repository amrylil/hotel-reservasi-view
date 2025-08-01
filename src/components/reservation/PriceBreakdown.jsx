export const PriceBreakdown = ({ pricePerNight, nights }) => {
  const totalPrice = nights * pricePerNight;
  return (
    <div className="bg-white/5 rounded-lg p-6 mb-8">
      <h3 className="text-lg font-semibold text-white mb-4">Price Breakdown</h3>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-300">Price per night</span>
          <span className="text-white">
            Rp {pricePerNight.toLocaleString("id-ID")}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-300">Number of nights</span>
          <span className="text-white">
            {nights} night{nights > 1 ? "s" : ""}
          </span>
        </div>
        <div className="border-t border-white/20 pt-3 mt-3">
          <div className="flex justify-between text-lg font-semibold">
            <span className="text-white">Total Amount</span>
            <span className="text-white">
              Rp {totalPrice.toLocaleString("id-ID")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
