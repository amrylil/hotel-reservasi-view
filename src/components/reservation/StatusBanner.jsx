export const StatusBanner = ({ status }) => {
  if (status === "confirmed") {
    return (
      <div className="text-center p-6 bg-green-900/50 rounded-lg">
        <p className="text-green-300 mb-2 font-semibold flex items-center justify-center gap-2">
          <SuccessIcon /> Payment Confirmed
        </p>
        <p className="text-gray-300 text-sm">
          Your reservation is confirmed. We look forward to welcoming you!
        </p>
      </div>
    );
  }
  if (status === "cancelled") {
    return (
      <div className="text-center p-6 bg-red-900/50 rounded-lg">
        <p className="text-red-300 mb-2 font-semibold flex items-center justify-center gap-2">
          <ErrorIcon /> Reservation Cancelled
        </p>
        <p className="text-gray-300 text-sm">
          This reservation has been cancelled.
        </p>
      </div>
    );
  }
  return null;
};
