import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import { Spinner } from "react-bootstrap";
import DashboardLayout from "../../../components/DashboardLayout";
import LeaderboardHeader from "./leaderboardHeader";
import LeaderboardTable from "./leaderboardTable";
import { fetchTournamentData } from "./TournamentData";
import AddRecordModal from "../AddRecord";
import AddChubRecordModal from "./AddChubRecord";
import "../../assets/css/dashboard.css";


const Leaderboard = () => {
  const [tournament, setTournament] = useState("Blue Marline Cove Wahoo Open");
  const [day, setDay] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChubModalOpen, setIsChubModalOpen] = useState(false);
  const [tournamentData, setTournamentData] = useState({
    wahooOpen: { day_1: [], day_2: [] },
    chubCay: { day_1: [], day_2: [] },
    chubCayOpen: { day_1: [], day_2: [] },
    chubCayInvitational: { day_1: [], day_2: [] },
  });

  useEffect(() => {
    loadTournamentData();
  }, []);

  const loadTournamentData = async () => {
    setLoading(true);
    const data = await fetchTournamentData();
    console.log(data);
    setTournamentData(data);
    setLoading(false);
  };

  const handleDropdownChange = (e) => {
    const { name, value } = e.target;
    if (name === "tournament") {
      setTournament(value);
      setDay(""); 
    } else {
      setDay(value);
    }
  };

  return (
    <DashboardLayout>
      <ToastContainer />
      <div className="main-content">
        <LeaderboardHeader
          tournament={tournament}
          day={day}
          handleDropdownChange={handleDropdownChange}
        />
        <div className="content-section">
          {loading ? (
            <Spinner animation="border" role="status" className="spinner" />
          ) : (
            <LeaderboardTable
              tournament={tournament}
              day={day}
              tournamentData={tournamentData}
              setIsModalOpen={setIsModalOpen}
              setIsChubModalOpen={setIsChubModalOpen}
              setSelectedRow={setSelectedRow}
              setIsEditMode={setIsEditMode}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      <AddRecordModal
        show={isModalOpen}
        day={day}
        selectedRow={selectedRow}
        isEditMode={isEditMode}
        tournamentName={tournament}
        onClose={() => setIsModalOpen(false)}
      />

      <AddChubRecordModal
        show={isChubModalOpen}
        day={day}
        selectedRow={selectedRow}
        isEditMode={isEditMode}
        onClose={() => setIsChubModalOpen(false)}
      />
    </DashboardLayout>
  );
};

export default Leaderboard;
