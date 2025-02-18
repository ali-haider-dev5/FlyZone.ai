import React, { useState, useEffect } from "react";

const EditRecordModal = ({ show, onClose }) => {
  console.log("Modal props", { show });

  const [boatName, setBoatName] = useState("");
  const [captainName, setCaptainName] = useState("");
  const [fishWeights, setFishWeights] = useState([]);

//   useEffect(() => {
//     if (record) {
//       setBoatName(record.boat_name || "");
//       setCaptainName(record.caption_name || "");
//       setFishWeights(record.fish_weight || []);
//     }
//   }, [record]); 

//   if (!show) return null;

  return (
    <div className="modal">
      <div className="modal-content-1 modal-content">
        <h2>Edit Record</h2>
        <label>
          Boat Name:
          <input
            type="text"
            value={boatName}
            onChange={(e) => setBoatName(e.target.value)}
          />
        </label>
        <label>
          Captain Name:
          <input
            type="text"
            value={captainName}
            onChange={(e) => setCaptainName(e.target.value)}
          />
        </label>
        <label>
          Fish Weight 1:
          <input
            type="number"
            value={fishWeights[0] || ""}
            onChange={(e) => {
              const updatedWeights = [...fishWeights];
              updatedWeights[0] = e.target.value;
              setFishWeights(updatedWeights);
            }}
          />
        </label>
        <label>
          Fish Weight 2:
          <input
            type="number"
            value={fishWeights[1] || ""}
            onChange={(e) => {
              const updatedWeights = [...fishWeights];
              updatedWeights[1] = e.target.value;
              setFishWeights(updatedWeights);
            }}
          />
        </label>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default EditRecordModal;
