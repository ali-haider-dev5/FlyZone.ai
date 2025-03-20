import React, { useState, useEffect } from "react";
import WestEndMadnessImage from "../../assets/images/West_End_Meatfish_Madness_Compressed__1___1_-removebg.png";
import WestEndMeatfishImage from "../../assets/images/West-End-Meatfish-Mania_large.png";
import { UserAvatar } from "../../components/userAvater";
import addressImg from "../../assets/images/profile/address.png";
import phoneImg from "../../assets/images/profile/phone.png";
import InboxImg from "../../assets/images/profile/inbox.png";

import { useSelector } from "react-redux";
import "../../assets/css/profile.css";

export default function Profile() {
  const userData = useSelector((state) => state.user?.user);
  const [user, setUser] = useState(userData);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    console.log(user);
  }, []);

  const navLinks = {
    West: [
      {
        path: "/tournaments/west-end-meatfish-madness",
        title: "April 24-26, 2025",
        image: WestEndMadnessImage,
        price: "$110",
        mainTitle: "West-end-meatfish-madness",
        width: "245",
      },
      {
        path: "/tournaments/west-end-meatfish-mania",
        title: "May 8-10, 2025",
        image: WestEndMeatfishImage,
        price: "$130",
        mainTitle: "West-end-meatfish-mania",
        width: "215",
      },
    ],
  };

  return (
    <div className="container layout-space ">
      <div className="main-forum-detail-1">
        {/* Profile Section */}
        <div className="d-flex flex-column justify-content-center text-center">
          <div className="w-full d-flex justify-content-center">
            <UserAvatar
              name={user?.name}
              size={150}
            topMargin={-84}
            />
          </div>
          <h5 className="mt-2">{user?.name || "Guest User"}</h5>
          <hr />
        </div>
        <div className="details text-left">
  <h5 className="fw-bold mb-4">Contact Info</h5>

  <div className="d-flex flex-column gap-3 px-4">
    <p className="mb-0"><span className="fw-bold">Email:</span> {user?.email}</p>
    <p className="mb-0"><span className="fw-bold">Phone:</span> {user?.phone}</p>
    <p className="mb-0"><span className="fw-bold">Address:</span> {user?.address}</p>
    <p className="mb-0"><span className="fw-bold">Zip Code:</span> {user?.zip}</p>
    <p className="mb-0"><span className="fw-bold">City:</span> {user?.city}</p>
    <p className="mb-0"><span className="fw-bold">State:</span> {user?.state}</p>
    <p className="mb-0"><span className="fw-bold">Boat Name:</span> {user?.boat_name}</p>
  </div>
</div>


        <hr />

        {/* Events Section */}
        <div className="d-flex flex-column justify-content-left align-items-left">
          <h5 className="">Event</h5>
          {navLinks["West"].length === 0 ? (
            <p className="text-center">You have registered for all events!</p>
          ) : (
            <div className="event-list p-3">
              {navLinks["West"].map((event, index) => (
                <div key={index} className="event-card">
                  <img
                    src={event.image}
                    width={event.width}
                    alt={event.mainTitle}
                  />
                  <p>{event.title}</p>
                  <button className="btn   w-100">
                    
                   <a href="/tournaments/west-end-meatfish-madness" className=" fw-bold text-black text-decoration-none">View Event</a> 
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Registered Events Section */}
        {/* <div className="d-flex justify-content-center align-items-center flex-column">
          <h3 className="event-title">Your Registered Events</h3>
          <p className="text-center">
            You haven't registered for any events yet.
          </p>
        </div> */}
      </div>
    </div>
  );
}