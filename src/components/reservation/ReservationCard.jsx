import { PriceBreakdown } from "./PriceBreakdown";
import { PaymentSection } from "./PaymentSection";
import { StatusBanner } from "./StatusBanner";

export const ReservationCard = ({ reservation, paymentProps }) => {
  const checkIn = new Date(reservation.check_in);
  const checkOut = new Date(reservation.check_out);
  const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)) || 1;
  const pricePerNight = reservation.room?.price_per_night || 0;
  const totalPrice = nights * pricePerNight;

  const statusColors = {
    confirmed: "bg-green-600/20 text-green-300",
    cancelled: "bg-red-600/20 text-red-300",
    pending: "bg-yellow-600/20 text-yellow-300",
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg overflow-hidden">
      <img
        src={reservation.room?.images?.[0] || "/placeholder.jpg"}
        alt={reservation.room?.room_type || "Room"}
        className="w-full h-64 object-cover"
      />
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {reservation.room?.room_type || "Room"}
            </h2>
            <p className="text-gray-300">
              Room {reservation.room?.room_number}
            </p>
          </div>
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${
              statusColors[reservation.status] || statusColors.pending
            }`}
          >
            {reservation.status}
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Guest Name</p>
              <p className="text-white font-medium">{reservation.user_name}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Check-in</p>
              <p className="text-white font-medium">
                {checkIn.toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Check-out</p>
              <p className="text-white font-medium">
                {checkOut.toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">Room Facilities</p>
            <ul className="space-y-2 list-disc list-inside">
              {reservation.room?.facilities?.map((facility, index) => (
                <li key={index} className="text-white text-sm">
                  {facility}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PriceBreakdown pricePerNight={pricePerNight} nights={nights} />
        {reservation.status === "pending" ? (
          <PaymentSection {...paymentProps} totalPrice={totalPrice} />
        ) : (
          <StatusBanner status={reservation.status} />
        )}
      </div>
    </div>
  );
};
