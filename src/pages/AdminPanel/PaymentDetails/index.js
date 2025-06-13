import { useState, useEffect } from "react";
import "../../../assets/css/dashboard.css";
import { useGetAllPaymentDetailsMutation } from "../../../features/Registration/api";

const PaymentDetails = () => {
  const [loading, setLoading] = useState(false);

  const [getAllPaymentDetails] = useGetAllPaymentDetailsMutation();
  const [paymentData, setPaymentData] = useState([]);

  const fetchPaymentDetails = async () => {
    setLoading(true);
    try {
      const response = await getAllPaymentDetails().unwrap();
      if (response?.payments) {
        setPaymentData(response.payments);
      }
    } catch (err) {
      console.error("Error fetching payment details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentDetails();
  }, []);

  return (
    <>
      <div>
        <div className="header mt-4">
          <div className="header-row">
            <h1>Payment Details</h1>
          </div>
        </div>

        <div className="content-section">
          <div className="leader_board_table_container">
            <table className="table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Captain Name</th>
                  <th>Event Name</th>
                  <th>Boat Fee</th>
                  <th>Event Fee</th>
                  <th>Total Amount</th>
                  <th>Payment Method</th>
                  <th>Payment Date</th>
                  <th>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9" className="text-center p-4">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : paymentData.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center p-4">
                      <strong>No Payment Data Found</strong>
                    </td>
                  </tr>
                ) : (
                  paymentData.map((payment, index) => (
                    <tr key={payment._id}>
                      <td>{index + 1}</td>
                      <td>{`${payment.userId?.firstName || ""} ${
                        payment.userId?.lastName || ""
                      }`}</td>
                      <td>{payment.eventId?.name || "N/A"}</td>
                      <td>${payment.boatFee || 0}</td>
                      <td>${payment.eventFee || payment.amount}</td>
                      <td>
                        $
                        {payment.paymentId?.totalAmount ??
                          (payment.eventFee || 0) + (payment.boatFee || 0)}
                      </td>
                      <td>{payment.paymentStatus || "Not Paid"}</td>
                      <td>
                        {payment.paymentStatus === "paid" &&
                        payment.paymentId?.createdAt
                          ? new Date(
                              payment.paymentId.createdAt
                            ).toLocaleString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                              hour12: true,
                            })
                          : "-"}
                      </td>
                      <td
                        style={{
                          color:
                            payment.paymentId?.status === "pending"
                              ? "blue"
                              : payment.paymentId?.status === "succeeded"
                              ? "green"
                              : payment.paymentId?.status === "failed"
                              ? "red"
                              : "black",
                        }}
                      >
                        {payment.paymentId?.status || "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentDetails;
