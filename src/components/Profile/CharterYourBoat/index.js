import { useState } from "react";
import { TeamDetailsTabsWrapper } from "../MyTeam/TeamDetails/style";
import BoatListing from "./BoatListing";
import { CharterYourBoatWrapper } from "./style";
import { ToastContainer } from "react-toastify";

function BoatTabs() {
  const [activeTab, setActiveTab] = useState("all");
  const [showCaptainInfo, setShowCaptainInfo] = useState(false);
  const [showBoatForm, setShowBoatForm] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <TeamDetailsTabsWrapper>
      <CharterYourBoatWrapper>
        <div className="charter-your-boat-banner">
          <div className="charter-your-boat-headings d-flex flex-row align-items-center justify-content-between">
            <div>
              <div className="charter-your-boat-title">Charter Your Boat</div>
              <div className="charter-your-boat-content">
                Here you can charter your boats for a tournament
              </div>
            </div>
            <button
              className="btn btn-outline-primary load-more-btnn"
              onClick={() => setShowBoatForm(true)}
            >
              Add Your Boat
            </button>
          </div>
          {/* Only show tabs if NOT in captain view and NOT in form */}
          {!showCaptainInfo && !showBoatForm && (
            <div className="team-details-tabs-main">
              <ul
                className="nav nav-pills mb-3 d-flex flex-row chat-header-tabs team-details-header m-4"
                id="pills-tab"
                role="tablist"
              >
                <li className="nav-item" style={{ flex: 1 }}>
                  <button
                    className={`nav-link ${
                      activeTab === "all" ? "active" : ""
                    }`}
                    onClick={() => handleTabChange("all")}
                  >
                    All Boat
                  </button>
                </li>
                <li className="nav-item" style={{ flex: 1 }}>
                  <button
                    className={`nav-link ${
                      activeTab === "pending" ? "active" : ""
                    }`}
                    onClick={() => handleTabChange("pending")}
                  >
                    Pending Request
                  </button>
                </li>
                <li className="nav-item" style={{ flex: 1 }}>
                  <button
                    className={`nav-link ${
                      activeTab === "approved" ? "active" : ""
                    }`}
                    onClick={() => handleTabChange("approved")}
                  >
                    Free To Occupy
                  </button>
                </li>
                <li className="nav-item" style={{ flex: 1 }}>
                  <button
                    className={`nav-link ${
                      activeTab === "occupied" ? "active" : ""
                    }`}
                    onClick={() => handleTabChange("occupied")}
                  >
                    Occupied Boats
                  </button>
                </li>
              </ul>
            </div>
          )}
          <BoatListing
            type={activeTab}
            showCaptainInfo={showCaptainInfo}
            setShowCaptainInfo={setShowCaptainInfo}
            showBoatForm={showBoatForm}
            setShowBoatForm={setShowBoatForm}
          />
        </div>
      </CharterYourBoatWrapper>
      <ToastContainer />
    </TeamDetailsTabsWrapper>
  );
}

export default BoatTabs;
