import React from "react";
import { useLocation } from "react-router-dom";
import Avatar from "react-avatar";
import "../../assets/css/profile.css";

export default function PublicProfile() {
  const location = useLocation();
  const userData = location?.state?.user;
  return (
    <div className="container layout-space">
      <div className="main-forum-detail-1">
        {/* Profile Section */}
        <div className="d-flex flex-column justify-content-center text-center">
          <div className="d-flex justify-content-center w-full">
            <div className="d-flex justify-content-center w-full flex-column align-items-center">
              <Avatar size="120" name={userData?.boat_name} round={true} />
            </div>
          </div>
          <h5 className="mt-2">{userData?.captain_name || "Guest User"}</h5>
          <hr />
        </div>
      </div>
    </div>
  );
}

