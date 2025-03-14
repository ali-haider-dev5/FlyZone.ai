import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { toast } from "react-toastify";

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [amount, setAmount] = useState(10);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) {
      return;
    }
    const cardElement = await elements.getElement(CardElement);
    const { error, token } = await stripe.createToken(cardElement);

    if (error) {
      // show toast message
      return;
    }

    setLoading(true);
    try {
      // const response = await axios.post(
      //   "https://flyzone.ai/flyzone_laravel/api/tournament/add",
      //   formData,
      //   {
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //   }
      // );
      // if (response.status === 200) {
      //   toast.success("Registration Successful!", { autoClose: 3000 });
      //   setTimeout(() => navigate("/"), 2000); // Delay navigation
      // } else {
      //   toast.error(response?.data?.message?.[0] || "Something went wrong.", {
      //     autoClose: 3000,
      //   });
      // }
    } catch (err) {
      console.error("API Error:", err);
      toast.error("API Error: Unable to register.", { autoClose: 3000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
      />
      <CardElement />
      <button type="submit" disabled={!stripe}>
        Pay
      </button>
    </form>
  );
}

export default PaymentForm;
