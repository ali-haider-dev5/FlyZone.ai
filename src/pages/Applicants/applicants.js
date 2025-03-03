import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import DashboardLayout from "../../components/DashboardLayout";
import axios from "axios";
import "../../assets/css/dashboard.css";

import "react-toastify/dist/ReactToastify.css";

const Applicants = () => {
  const [showRecords, setShowRecords] = useState([]);

  const getTournamentRecord = async () => {
    try {
      const response = await axios.get(
        "https://flyzone.ai/flyzone_laravel/api/reg-tournaments",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.data) {
        setShowRecords(response.data.data); // ✅ Set data properly
      }
    } catch (err) {
      toast.error("Something went wrong.");
    }
  };

  useEffect(() => {
    getTournamentRecord();
  }, []);

  return (
    <DashboardLayout>
      <ToastContainer />
      <div className="main-content">
        {/* Top Header */}
        <div className="header mt-5">
          <div className="header-row">
            <h1>Applicants</h1>
          </div>
        </div>

        {/* Table */}
        <div className=" mt-5">
          <table className="table m-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Chub Cay Classic</th>
                <th>Chub Cay Open</th>
                <th>Chub Cay Invitational</th>
              </tr>
            </thead>
            <tbody>
              {showRecords.length > 0 ? (
                showRecords.map((applicant) => (
                  <tr key={applicant.id}>
                    <td>{applicant.id}</td>
                    <td>{applicant.name}</td>
                    <td>{applicant.email}</td>
                    <td>{applicant.chub_cay_classic ? "Yes" : "No"}</td>
                    <td>{applicant.chub_cay_open ? "Yes" : "No"}</td>
                    <td>{applicant.chub_cay_invitational ? "Yes" : "No"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Applicants;
