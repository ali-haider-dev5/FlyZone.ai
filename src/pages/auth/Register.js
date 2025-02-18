
import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AuthRegister() {
  return (
    <div className="login-page">
      <ToastContainer />
      <div className="wrapper">
        <div className="title">Login</div>
        <form>
            <input type="text"/>
            <input type="text"/>
            <input type="text"/>
            <button>Submit button</button>
        </form>
      </div>
    </div>
  );
}
