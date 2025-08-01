import { Link } from "react-router-dom";

export const ReservationHeader = () => (
  <header className="text-center py-12">
    <h1 className="text-4xl font-bold mb-4">Reservation Details</h1>
    <Link
      to="/my-reservations"
      className="text-blue-400 hover:underline inline-block"
    >
      ← Back to Reservations
    </Link>
  </header>
);
