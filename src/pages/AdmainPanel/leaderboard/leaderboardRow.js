const LeaderboardRow = ({
  tournament,
  record,
  setSelectedRow,
  setIsEditMode,
  setIsModalOpen,
  setIsChubModalOpen,
}) => {
  console.log(record);
  return (
    <>
      <tr>
        <th>{record.id}</th>
        <td>{record.boat_name}</td>
        <td>{record.captain_name}</td>
        {tournament === "Blue Marline Cove Wahoo Open" && (
        <>
          {Array.isArray(record.fish_weights) && record.fish_weights.length > 0
            ? record.fish_weights.map((weight, i) => <td key={i}>{weight || "--"}</td>)
            : Array(5).fill("--").map((_, i) => <td key={i}>--</td>)
          }
        </>
      )}
        <td>
          <button
            className="btn btn-primary"
            onClick={() => {
              setSelectedRow(record);
              setIsEditMode(true);
              setIsModalOpen(true);
            }}
          >
            Edit
          </button>
        </td>
      </tr>
    </>
  );
};

export default LeaderboardRow;
