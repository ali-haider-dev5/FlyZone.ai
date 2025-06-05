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
  const location = useLocation();
  const { record } = location.state || {};
  const getScoringRecord = async (userId, eventId) => {
    try {
      const response = await getScoringById({ captainId: userId, eventId });
      console.log(response?.data?.eventScore)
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

  const columns = [
    "No",
    "Day Number",
    "Boat Name",
    "Captain Name",
    "Fish Type",
    "Point",
    "Action",
  ];

  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record?.Day || "N/A"}</td>
      <td>{record?.boatName || "N/A"}</td>
      <td>{record?.captainName || "N/A"}</td>
      <td>{record?.fishType || "N/A"}</td>
      <td>{record?.point || "N/A"}</td>
      <td className="image-pointer">
        <div className="d-flex gap-2">
          <FaRegEdit
            // onClick={() => handleEditClick(record)}
            className="fs-3 text-success"
          />
          <RiDeleteBin6Line
            // onClick={() => showDeleteModalHandler(record.id)}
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
        <AddFishScoringModal
          show={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={() => getScoringRecord(record?._id)}
          record={record}
        />
        <EditFishScoringModal
          // show={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          // onSave={() => getScoringRecord(record?._id)}
          record={record}
        />
        <DeleteFishScore
          // show={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          // onSave={() => getScoringRecord(record?._id)}
          record={record}
        />
      </div>
    </div>
  );
};

export default AllFishScoreDetails;
