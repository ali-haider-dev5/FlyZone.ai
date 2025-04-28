import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Table from "../../../components/admin/table";
import {
  useGetScoreUpdateMutation,
  useGetAllEventScoreTournamentMutation,
} from "../../../features/FishTypes/api";

const FishDetails = () => {
  const location = useLocation();
  const { eventId } = location.state || {};
  const [UpdateFishTypes] = useGetScoreUpdateMutation();
  const [GetAllEventScoreTournament] = useGetAllEventScoreTournamentMutation();
  const [loading, setLoading] = useState(false);
  const [scoringData, setScoringData] = useState([]);
  const columns = [
    "No",
    "Fish Type",
    "Size",
    "Video",
    "Is Release",
    "Is Kept",
    "Day Number",
    "Status",
  ];

  const getTournamentRecord = async () => {
    if (!eventId) return;
    try {
      const response = await GetAllEventScoreTournament(eventId);
      if (response?.data?.scorring) {
        setScoringData(response?.data?.scorring)
      }
    } catch (err) {
    }
  };

  useEffect(() => {
    getTournamentRecord();
  }, []);

  const handleToggle = async (recordToUpdate) => {
    const isApprovedData = {
      index: recordToUpdate.index,
      scoreId: eventId,
    };
    setLoading(true);
    try {
      const response = await UpdateFishTypes(isApprovedData);
      if (response?.data) {
        const updatedData = scoringData.map((item) =>
          item.index === recordToUpdate.index
            ? { ...item, isApproved: !item.isApproved }
            : item
        );
        setScoringData(updatedData);
        // getTournamentRecord();
        toast.success("Status updated successfully.");
      } else {
        toast.error("Failed to update status.");
      }
    } catch (err) {
      toast.error("Something went wrong while updating.");
    } finally {
      setLoading(false);
    }
  };

  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record?.species || "N/A"}</td>
      <td>{record?.size || "N/A"}</td>
      <td>
        <a href={record.videoURL} target="_blank" rel="noopener noreferrer">
          Video Here
        </a>
      </td>
      <td>{record?.isRelease ? "Is Release" : "No"}</td>
      <td>{record?.isKept ? "Is Kept" : "No"}</td>
      <td>{record?.day || "N/A"}</td>
      <td>
        <div className="toggle-container">
          <label className="switch">
            <input
              type="checkbox"
              disabled={loading}
              checked={record?.isApproved || false}
              onChange={() => handleToggle(record)}
            />
            <span className="slider"></span>
          </label>
          <span
            className={`status-label ${
              record?.isApproved ? "active-text" : "inactive-text"
            }`}
          >
            {record?.isApproved ? "Active" : "Inactive"}
          </span>
        </div>
      </td>
    </tr>
  );

  return (
    <>
      <ToastContainer />
      <div className="content-section">
        <div className="header-row">
          <h1>Fish Types</h1>
        </div>
        <div className="mt-4">
          <Table
            columns={columns}
            data={scoringData}
            renderRow={renderRow}
          />
        </div>
      </div>
    </>
  );
};

export default FishDetails;
