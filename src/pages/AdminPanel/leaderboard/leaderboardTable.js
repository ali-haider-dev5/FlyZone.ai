import LeaderboardRow from "./leaderboardRow";

const LeaderboardTable = ({ tournament, day, tournamentData, setIsModalOpen, setIsChubModalOpen, setSelectedRow, setIsEditMode }) => {
  const tournamentMapping = {
    "Blue Marline Cove Wahoo Open": "wahooOpen",
    "Chub Cay Classic": "chubcay",
    "Chub Cay Open": "chubcayOpen",
    "Chub Cay Invitational": "chubcayInvitational",
  };

  const tournamentKey = tournamentMapping[tournament] || "";
  const dayData = tournamentData[tournamentKey]?.[`day_${day}`] || [];


  return (
    <table className="table">
      <thead>
        <tr>
          <th>No</th>
          <th>Boat Name</th>
          <th>Captain Name</th>
          {tournament === "Blue Marline Cove Wahoo Open" && (
            <>
              <th>Fish Weight 1 (lbs)</th>
              <th>Fish Weight 2 (lbs)</th>
              <th>Fish Weight 3 (lbs)</th>
              <th>Fish Weight 4 (lbs)</th>
              <th>Fish Weight 5 (lbs)</th>
            </>
          )}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {dayData.map((record, index) => (
          <LeaderboardRow
            key={index}
            index={index}
            record={record}
            tournament={tournament}
            setIsModalOpen={setIsModalOpen}
            setIsChubModalOpen={setIsChubModalOpen}
            setSelectedRow={setSelectedRow}
            setIsEditMode={setIsEditMode}
          />
        ))}
      </tbody>
    </table>
  );
};

export default LeaderboardTable;
