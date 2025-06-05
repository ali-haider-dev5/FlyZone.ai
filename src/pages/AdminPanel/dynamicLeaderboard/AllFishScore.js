import { useState, useEffect } from "react";
import Table from "../../../components/admin/table";
import { useGetScoringByIdMutation } from "../../../features/scoring/api";
import AddFishScoringModal from "./AddRecord";
import Button from "../../../components/Button";
import { FiPlus } from "react-icons/fi";
import { useLocation } from "react-router-dom";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import DeleteFishScore from "./DeleteRecord";
import EditFishScoringModal from "./EditRecord";

const AllFishScoreDetails = () => {
  const [getScoringById] = useGetScoringByIdMutation();
  const [scoringData, setScoringData] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [scoreRuleData, setScoreRuleData] = useState([]);
  const location = useLocation();
  const { record } = location.state || {};

  const getScoringRecord = async (userId, eventId) => {
    try {
      const response = await getScoringById({ captainId: userId, eventId });
      setScoreRuleData(response?.data?.eventScore);
      if (response?.data?.eventScore) {
        setScoringData(response.data.eventScore.score);
      } else {
        console.warn("No data returned from scoring API.");
      }
    } catch (err) {
      console.error("Error fetching scoring data:", err);
    }
  };

  useEffect(() => {
    if (record) {
      getScoringRecord(record?.userId?._id, record?.eventId?._id);
    }
  }, [record]);

  const handleEditClick = (record) => {
    setSelectedRecord(record);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (record) => {
    setSelectedRecord(record);
    setIsDeleteModalOpen(true);
  };

  const columns = [
    "No",
    "Boat Name",
    "Captain Name",
    "Day Number",
    "Fish Type",
    "Point",
    "Action",
  ];

  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record?.boatName || "N/A"}</td>
      <td>{record?.captainName || "N/A"}</td>
      <td>{record?.Day || "N/A"}</td>
      <td>{record?.fishType || "N/A"}</td>
      <td>{record?.point || "N/A"}</td>
      <td className="image-pointer">
        <div className="d-flex gap-2">
          <FaRegEdit
            onClick={() => handleEditClick(record)}
            className="fs-3 text-success"
          />
          <RiDeleteBin6Line
            onClick={() => handleDeleteClick(record)}
            className="fs-3 text-danger"
          />
        </div>
      </td>
    </tr>
  );

  return (
    <div className="content-section">
      <div className="header-row">
        <h1>Fish Types</h1>
      </div>
      <div className="d-flex justify-content-end mt-3">
        <Button
          onClick={() => setIsAddModalOpen(true)}
          startIcon={<FiPlus />}
          text="Add Scoring Fish Type"
        />
      </div>
      <div className="mt-4">
        <Table columns={columns} data={scoringData} renderRow={renderRow} />

        {/* Add Modal */}
        <AddFishScoringModal
          show={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={() =>
            getScoringRecord(record?.userId?._id, record?.eventId?._id)
          }
          record={record}
        />

        {/* Edit Modal */}
        <EditFishScoringModal
          show={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={() =>
            getScoringRecord(record?.userId?._id, record?.eventId?._id)
          }
          fishDetail={selectedRecord}
          record = {record}
            id={scoreRuleData?.id}

        />

        {/* Delete Modal */}
        <DeleteFishScore
          show={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          scoreId={selectedRecord?.scoreId}
          id={scoreRuleData?.id}
          refreshData={() =>
            getScoringRecord(record?.userId?._id, record?.eventId?._id)
          }
        />
      </div>
    </div>
  );
};

export default AllFishScoreDetails;
