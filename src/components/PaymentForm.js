import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { toast } from "react-toastify";

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate= useNavigate();
  const [amount, setAmount] = useState(1500);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const storedTotalAmount = parseInt(localStorage.getItem("total_amount")) || 0;
  const storedSelectedEntries = JSON.parse(localStorage.getItem("selected_entries")) || [];
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    const cardElement = await elements.getElement(CardElement);
    const { error, token } = await stripe.createToken(cardElement);
    const authToken = localStorage.getItem("authToken");
    const formData ={
      amount:amount + storedTotalAmount,
      selectedEntries : storedSelectedEntries,
      purpose:"Subscription Payment"
    }
    return console.log(formData,"formData")
    if (error) {
      setError(error.message);
    } else {
      setLoading(true);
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
        if (response.status === 200) {
          toast.success("Registration Successful!", { autoClose: 3000 });
          setTimeout(() => navigate("/"), 2000); 
        } else {
          toast.error(response?.data?.message?.[0] || "Something went wrong.", {
            autoClose: 3000,
          });
        }
      } catch (err) {
        console.error("API Error:", err);
        toast.error("API Error: Unable to register.", { autoClose: 3000 });
      } finally {
        setLoading(false);
      }
    }
  };


  return (
    <div className="container mt-3 event-payment-card">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Payment Details</h2>
              <form onSubmit={handleSubmit}>
              <div className="mb-3">
                  <label htmlFor="amount" className="form-label">
                    Optional Events
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="totalAmount"
                    value={storedTotalAmount}
                    disabled={storedTotalAmount}
                    placeholder="Optional Events Amount"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="amount" className="form-label">
                    Amount
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="amount"
                    value={amount}
                    disabled={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount"
                    required
                  />
                </div>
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

                {/* Error and Success Messages */}
                {error && <div className="alert alert-danger">{error}</div>}
                {success && (
                  <div className="alert alert-success">{success}</div>
                )}

                {/* Submit Button */}
                <button type="submit" className="btn w-100" disabled={!stripe}>
                  Pay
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
