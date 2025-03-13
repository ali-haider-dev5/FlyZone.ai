import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { FaAngleLeft , FaAngleRight } from "react-icons/fa6";

import ReactPaginate from "react-paginate";
import "react-toastify/dist/ReactToastify.css";
import "../../../assets/css/pagination.css";
import {
  getTokenFromLocalStorage,
  IsAdminLoggedIn,
} from "../../../utils/helpers";
import { useNavigate } from "react-router-dom";

const Applicants = () => {
  const [showRecords, setShowRecords] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const recordsPerPage = 10;
  const navigate = useNavigate();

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
        setShowRecords(response.data.data);
      }
    } catch (err) {
      toast.error("Something went wrong.");
    }
  };

  const checkIsUserLoggedIn = async () => {
    const tokenValidation = await getTokenFromLocalStorage();
    if (!tokenValidation.token) {
      localStorage.clear();
      navigate("/login");
    }

    const isAdmin = await IsAdminLoggedIn();
    if (!isAdmin) {
      navigate("/");
    }
  };

  useEffect(() => {
    checkIsUserLoggedIn();
    getTournamentRecord();
  }, []);

  // Pagination Logic
  const offset = currentPage * recordsPerPage;
  const currentRecords = showRecords.slice(offset, offset + recordsPerPage);
  const totalPages = Math.ceil(showRecords.length / recordsPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <>
      <ToastContainer />
      <div>
        {/* Top Header */}
        <div className="header mb-3 p-3  text-white rounded">
          <div className="header-row">
            <h1 className="text-center">Applicants</h1>
          </div>
        </div>

        {/* Table */}
        <div className="mt-5">
          <table className="table m-0 ">
            <thead className="bg-dark text-white ">
              <tr>
                <th scope="row">No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Chub Cay Classic</th>
                <th>Chub Cay Open</th>
                <th>Chub Cay Invitational</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.length > 0 ? (
                currentRecords.map((applicant, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{applicant.name}</td>
                    <td>{applicant.email}</td>
                    <td>{applicant.chub_cay_classic ? "Yes" : "No"}</td>
                    <td>{applicant.chub_cay_open ? "Yes" : "No"}</td>
                    <td>{applicant.chub_cay_invitational ? "Yes" : "No"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-4">
                    <strong>No records found</strong>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* React Paginate Component */}
        {totalPages > 1 && (
          <div className="pagination-container mt-3 d-flex justify-content-end">
            <ReactPaginate
              previousLabel={<FaAngleLeft/>}
              nextLabel={<FaAngleRight/>}
              breakLabel={"..."}
              pageCount={totalPages}
              marginPagesDisplayed={2}
              pageRangeDisplayed={3}
              onPageChange={handlePageClick}
              containerClassName={"pagination"}
              pageClassName={"page-item"}
              pageLinkClassName={"page-link"}
              previousClassName={"page-item"}
              previousLinkClassName={"page-link"}
              nextClassName={"page-item"}
              nextLinkClassName={"page-link"}
              breakClassName={"page-item"}
              breakLinkClassName={"page-link"}
              activeClassName={"active"}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Applicants;
