import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Table from "../../../components/admin/table";
import {
  useGetScoreUpdateMutation,
  useGetAllEventScoreTournamentMutation,
  useCatchUpUpdateMutation,
} from "../../../features/FishTypes/api";
import { BsClipboard2Plus } from "react-icons/bs";
import Button from "../../../components/Button";
import { BiSolidEdit } from "react-icons/bi";
import Modal from "../../../components/Modal";

const FishDetails = () => {
  const location = useLocation();
  const { eventId } = location.state || {};
  const [UpdateFishTypes] = useGetScoreUpdateMutation();
  const [GetAllEventScoreTournament] = useGetAllEventScoreTournamentMutation();
  const [UpdateCatchUp] = useCatchUpUpdateMutation();

  const [loading, setLoading] = useState(false);
  const [scoringData, setScoringData] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false); // This controls the Modal visibility
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [catchUpTime, setCatchUpTime] = useState("");

  const columns = [
    "No",
    "Fish Type",
    "Size",
    "Video",
    "Is Release",
    "Is Kept",
    "Day Number",
    "Status",
    "Catch Up Time",
  ];

  const getTournamentRecord = async () => {
    if (!eventId) return;
    try {
      const response = await GetAllEventScoreTournament(eventId);
      if (response?.data?.scorring) {
        setScoringData(response?.data?.scorring);
      }
    } catch (err) {}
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

  const formatToDatetimeLocal = (dateStr) => {
    const date = new Date(dateStr);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 16);
  };

  const openModal = (record) => {
    setSelectedRecord(record);

    // Format catchUpTime for datetime-local input
    const formattedTime = record.catchUpTime
      ? formatToDatetimeLocal(record.catchUpTime)
      : "";

    setCatchUpTime(formattedTime);
    setIsModalVisible(true);
  };

  const handleCatchUpUpdate = async (data) => {
    try {
      const update_body = {
        catchUpTime: catchUpTime,
        index: data.index,
        scoreId: eventId,
      };
      const response = await UpdateCatchUp(update_body);
      
      if (response?.data) {
        toast.success("Catch up time updated!");
        await getTournamentRecord();
        setIsModalVisible(false);
      }
    } catch (err) {
      toast.error("Something went wrong while updating.");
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
      <td>
        {record?.catchUpTime
          ? new Date(record.catchUpTime).toLocaleString("en-US", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
          : "N/A"}

        <BiSolidEdit
          className=" text-muted cursor-pointer"
          style={{ fontSize: "0.9rem" }}
          onClick={() => openModal(record)}
        />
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
          <Table columns={columns} data={scoringData} renderRow={renderRow} />
          <Modal
            show={isModalVisible}
            onHide={() => setIsModalVisible(false)}
            centered
            size="sm"
            handleClose={() => setIsModalVisible(false)}
          >
            <div>
              <div key={selectedRecord?.id}>
                <h5>Update Catch Up Time</h5>
                <input
                  type="datetime-local"
                  name="catch_up_time"
                  value={catchUpTime}
                  onChange={(e) => setCatchUpTime(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                />

                <div className="d-flex justify-content-center mt-3 gap-3">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleCatchUpUpdate(selectedRecord)}
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default FishDetails;
