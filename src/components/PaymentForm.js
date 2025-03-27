import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaInfoCircle } from "react-icons/fa";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useEventforPaymentTournamentMutation } from "../features/tournaments/api";
import { convertToFormData } from "../utils/helpers";
import axios from "axios";
import { toast } from "react-toastify";

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const params = useParams();

  const [amount, setAmount] = useState(1500);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [selectedOption, setSelectedOption] = useState("");

  const userInfo = useSelector((state) => state.user?.user);
  const [userRegisterForEvent] = useEventforPaymentTournamentMutation();

  const storedTotalAmount = parseInt(localStorage.getItem("total_amount")) || 0;
  const storedSelectedEntries = JSON.parse(localStorage.getItem("selected_entries")) || [];

  const subTotal = amount + storedTotalAmount;
  const convenience_fee = (4 / 100) * subTotal;
  const total = subTotal + convenience_fee;
  const dataNew = {
    event_id: params?.event_id || 2,
    email: userInfo?.email || "",
    name: userInfo?.name || "",
  };
  console.log(storedSelectedEntries,"formData")
  const handleSubmit = async (event) => {
    event.preventDefault();
  
    const authToken = localStorage.getItem("authToken");
  
    const formData1 = convertToFormData({
      event_id: params?.event_id || 2,
      email: userInfo?.email || "",
      name: userInfo?.name || "",
    });
  
    // CASH PAYMENT FLOW
    if (selectedOption === "cash") {
      try {
        const registrationRes = await userRegisterForEvent(formData1);
        if (registrationRes?.data?.success) {
          toast.success("Registration Successful!", { autoClose: 3000 });
          setSuccess("Registration successful!");
          setTimeout(() => navigate("/"), 2000);
        } else {
          toast.error("Registration failed.", { autoClose: 3000 });
        }
      } catch (err) {
        console.error("Registration Error:", err);
        toast.error("Unable to register with cash method.", { autoClose: 3000 });
      }
      return;
    }
  
    // CARD PAYMENT FLOW
    if (!stripe || !elements) return;
  
    const cardElement = elements.getElement(CardElement);
    const { error: stripeError, token } = await stripe.createToken(cardElement);
  
    if (stripeError) {
      setError(stripeError.message);
      return;
    }
  
    if (!token) {
      setError("Stripe token generation failed.");
      return;
    }
  
    setLoading(true);
    setError(null);
  
    const formData = {
      amount: total,
      stripe_token: token.id,
      selected_events: storedSelectedEntries.map((x) => x.value), // clean array without extra split
      purpose: "Subscription Payment",
      payment_method: "card",
    };

  
    try {
      const response = await axios.post(
        "https://flyzone.ai/flyzone_laravel/api/payments/process",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
        }
      );
  
      console.log("Payment Response:", response.data);
  
      if (response?.data?.success) {
        const registrationRes = await userRegisterForEvent(formData1);
        if (registrationRes?.data?.success) {
          toast.success("Registration Successful!", { autoClose: 3000 });
          setSuccess("Payment and registration successful!");
          setTimeout(() => navigate("/"), 2000);
        } else {
          toast.error("Payment done but registration failed.", { autoClose: 3000 });
        }
      } else {
        toast.error(response?.data?.message?.[0] || "Payment failed.", {
          autoClose: 3000,
        });
      }
    } catch (err) {
      console.error("API Error:", err);
      toast.error("API Error: Unable to process payment.", { autoClose: 3000 });
    } finally {
      setLoading(false);
    }
  };
  
  console.log(selectedOption,"selectedOption")

  return (
    <div className="container mt-3 event-payment-card">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Payment Details</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3 d-flex justify-content-between">
                  <label>Registration Fee</label>
                  <span>${amount}</span>
                </div>
                <div className="mb-3 d-flex justify-content-between">
                  <label>Optional</label>
                  <span>${storedTotalAmount}</span>
                </div>
                <div className="mb-3 d-flex justify-content-between add-border">
                  <label>SubTotal</label>
                  <span>${subTotal}</span>
                </div>
                {selectedOption === "card" && (
                  <>
                <div className="mb-3 d-flex justify-content-between ">
                  <label>Convenience Fee 4%</label>
                  <span>${convenience_fee.toFixed(2)}</span>
                </div>
                <div className="mb-3 d-flex justify-content-between">
                  <label>Total</label>
                  <span>${total.toFixed(2)}</span>
                </div></> )}
                <h2 className="card-title  mb-4">Select Payment Method</h2>
                <div className="d-flex justify-content-between mb-3 radio-payment">
                <label className="d-flex align-items-center gap-2 text-nowrap">
                <input type="radio" checked={selectedOption === "cash"}  name="cash" onChange={(event)=>setSelectedOption(event.target.value)} value="cash" /> Cash/Cheque
              </label>
              <label className="d-flex align-items-center gap-2 text-nowrap info-icon">
                <input type="radio" checked={selectedOption === "card"} value="card" onChange={(event)=>setSelectedOption(event.target.value)} /> Card Payment <FaInfoCircle  />
                <span className="tooltip-texts">Payment on Card charge 4% convenience fee</span>
              </label>

                </div>
                {selectedOption === "card" &&
                <div className="mb-3">
                  <label className="form-label">Card Details</label>
                  <div className="form-control" style={{ padding: "10px" }}>
                    <CardElement
                      options={{
                        style: {
                          base: {
                            fontSize: "16px",
                            color: "#424770",
                            "::placeholder": {
                              color: "#aab7c4",
                            },
                          },
                          invalid: {
                            color: "#9e2146",
                          },
                        },
                      }}
                    />
                  </div>
                </div> 
                }

                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <button type="submit"  className="btn btn-primary w-100" disabled={!stripe || loading || selectedOption === ""}>
                  {loading ? "Processing..." : "Pay"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentForm;
