const PaymentNotification = ({ message }) => {
  if (!message.text) return null;
  const styles = {
    success: "bg-green-900/50 text-green-300 border-green-700",
    error: "bg-red-900/50 text-red-300 border-red-700",
    pending: "bg-yellow-900/50 text-yellow-300 border-yellow-700",
    info: "bg-sky-900/50 text-sky-300 border-sky-700",
  };
  const icons = {
    success: <SuccessIcon />,
    error: <ErrorIcon />,
    pending: <InfoIcon />,
    info: <InfoIcon />,
  };
  return (
    <div
      className={`flex items-center gap-3 p-4 mb-4 rounded-lg text-sm border ${
        styles[message.type]
      }`}
    >
      {icons[message.type]}
      <span>{message.text}</span>
    </div>
  );
};

export const PaymentSection = ({
  onPay,
  onCheckStatus,
  paymentLoading,
  isCheckingStatus,
  paymentMessage,
  totalPrice,
}) => (
  <div className="text-center">
    <PaymentNotification message={paymentMessage} />
    <p className="text-gray-300 mb-4">
      Your reservation requires payment to be confirmed.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <button
        onClick={onPay}
        disabled={paymentLoading || isCheckingStatus}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 w-full sm:w-auto text-white px-8 py-3 rounded-lg font-semibold transition-colors"
      >
        {paymentLoading
          ? "Processing..."
          : `Pay Rp ${totalPrice.toLocaleString("id-ID")}`}
      </button>
      <button
        onClick={onCheckStatus}
        disabled={isCheckingStatus || paymentLoading}
        className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-500 w-full sm:w-auto text-white px-8 py-3 rounded-lg font-semibold transition-colors"
      >
        {isCheckingStatus ? "Checking..." : "Check Payment Status"}
      </button>
    </div>
  </div>
);
