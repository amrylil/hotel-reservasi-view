import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getReservationById,
  checkPaymentStatus,
  initiatePayment,
} from "../services/reservationService";
import { ReservationHeader } from "../components/reservation/ReservationHeader";
import { ReservationCard } from "../components/reservation/ReservationCard";

export default function ReservationDetail() {
  const { id } = useParams();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState({ type: "", text: "" });

  const fetchReservationData = async () => {
    try {
      const data = await getReservationById(id);
      setReservation(data);
    } catch (err) {
      console.error("Fetch Reservation Error:", err);
    }
  };

  const checkStatusAndUpdateView = async (isSilent = false) => {
    if (!isSilent) {
      setIsCheckingStatus(true);
      setPaymentMessage({
        type: "info",
        text: "Checking latest payment status...",
      });
    }
    try {
      await checkPaymentStatus(id);
      await fetchReservationData(); // Ambil data terbaru setelah cek status
      if (!isSilent)
        setPaymentMessage({ type: "success", text: "Status is up to date." });
    } catch (error) {
      console.error("Manual check failed:", error);
      if (!isSilent) setPaymentMessage({ type: "error", text: error.message });
    } finally {
      if (!isSilent) setIsCheckingStatus(false);
    }
  };

  useEffect(() => {
    const initialLoad = async () => {
      setLoading(true);
      await checkStatusAndUpdateView(true); // Cek status otomatis saat load
      setLoading(false);
    };
    initialLoad();
  }, [id]);

  const handlePayment = async () => {
    setPaymentLoading(true);
    setPaymentMessage({ type: "", text: "" });
    if (!window.snap) {
      setPaymentMessage({
        type: "error",
        text: "Payment service is not ready. Please refresh.",
      });
      setPaymentLoading(false);
      return;
    }
    try {
      const data = await initiatePayment(id);
      window.snap.pay(data.snapToken, {
        onSuccess: () => {
          setPaymentMessage({
            type: "success",
            text: "Payment successful! Refreshing status...",
          });
          checkStatusAndUpdateView(true);
        },
        onPending: () =>
          setPaymentMessage({
            type: "pending",
            text: "Waiting for your payment.",
          }),
        onError: () =>
          setPaymentMessage({ type: "error", text: "Payment process failed." }),
        onClose: () => {
          if (paymentMessage.type !== "success")
            setPaymentMessage({
              type: "info",
              text: "You closed the payment window.",
            });
        },
      });
    } catch (err) {
      setPaymentMessage({ type: "error", text: err.message });
    } finally {
      setPaymentLoading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen text-white flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  if (!reservation)
    return (
      <div className="min-h-screen text-white flex items-center justify-center">
        <p className="text-gray-400">Reservation not found.</p>
      </div>
    );

  const paymentProps = {
    onPay: handlePayment,
    onCheckStatus: () => checkStatusAndUpdateView(false),
    paymentLoading,
    isCheckingStatus,
    paymentMessage,
  };

  return (
    <div className="min-h-screen text-white pt-32">
      <ReservationHeader />
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <ReservationCard
          reservation={reservation}
          paymentProps={paymentProps}
        />
      </section>
    </div>
  );
}
