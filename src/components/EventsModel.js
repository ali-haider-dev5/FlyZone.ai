import React, { useState, useEffect, useRef } from "react";
import Modal from "../components/Modal";
import { useCreateTournamentCategoryForAdminMutation } from '../features/tournaments/api'
import { formatDateRange } from '../utils/helpers'
import { Link } from "react-router-dom";
import "../assets/css/eventModel.css";
<<<<<<< HEAD
<<<<<<< HEAD

=======
const modalSizeMap = {
  Wahoo: "md",
  Chub: "lg",
  West: "sm",
  Burunu: "sm",
};
>>>>>>> fe5bf2d (event manage)
const navLinks = {
  Wahoo: [
    {
      path: "/tournaments/wahoo-open",
      title: "January 16th to 18th 2025",
      image: BlueMarlin,
      width: "100%",
      register: false,
      name: "Wahoo Events",
    },
    {
      path: "/tournaments/championship",
      title: "February 13th to 15th 2025",
      image: Camp,
      width: "56%",
      register: false,
    },
  ],
  Chub: [
    {
      path: "/tournaments/chub-cay-classic",
      title: "March 13th to 15th, 2025",
      image: ClubClayClassicImage,
      width: "70%",
      register: true,
      name: "Chub Cay Events",
    },
    {
      path: "/tournaments/chub-cay-open",
      title: "March 27th to 29th, 2025",
      image: ChubClayOpenImage,
      width: "57%",
      register: true,
    },
    {
      path: "/tournaments/chub-cay-invitational",
      title: "April 11th to 13th, 2025",
      image: ChubClayInvitationsImage,
      width: "72%",
      register: true,
    },
  ],
  West: [
    {
      path: "/tournaments/west-end-meatfish-mania",
      title: "May 8th to 10th, 2025",
      image: WestEndMeatfishImage,
      width: "71%",
      register: true,
      name: "West And MeatFish",
    },
  ],
  Burunu: [
    {
      path: "/tournaments/burunu-boma",
      title: "May 2nd to 4th, 2025",
      image: BurunuBomaImage,
      width: "61%",
      register: false,
      name: "Burunu Boma",
    },
  ],
=======

const modalSizeMap = {
  "wahoo": "md",
  "chub-cay": "lg",
  "west-end-meat": "sm",
  "burunu-boma": "sm",
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
};

const eventAssets = {
  "blue-marlin-cove-wahoo-open": {
    width: "100%",
  },
  "blue-marlin-cove-championship": {
    width: "56%",
  },
  "chub-cay-classic-2025": {
    width: "70%",
  },
  "chub-cay-open-2025": {
    width: "57%",
  },
  "chub-cay-invitational-2025": {
    width: "72%",
  },
  "west-end-meatfish-mania": {
    width: "71%",
  },
  "burunu-boma": {
    width: "61%",
  },
}
export default function EventsModal({ event, onClose }) {
  const [eventdata, setEventData] = useState(null)
  const [getEvents] = useCreateTournamentCategoryForAdminMutation();
  const fetchEvents = async () => {
    try {
      const response = await getEvents(event.id);
      if (response?.data?.events) {
        
        setEventData(response.data.events);
      }
    } catch (err) {
      console.log("Something went wrong while fetching tournaments.");
    }
  };

  useEffect(() => {
    fetchEvents()
  }, [event])
  const [isModalVisible, setModalVisible] = useState(true);
  const modalRef = useRef(null);
<<<<<<< HEAD
  const eventData = navLinks[event];
=======
  const modalSize = modalSizeMap[event.slug] || "lg";
>>>>>>> 2ff50bc ( Node js flyzone migration completed)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setModalVisible(false);
        onClose?.();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  if (!isModalVisible || !eventdata) return null;

  return (
<<<<<<< HEAD
    <Modal show={isModalVisible} centered>
      <div className="modal-container3" ref={modalRef}>
=======
    <Modal show={isModalVisible} centered size={modalSize}>
      <div ref={modalRef}>
<<<<<<< HEAD
>>>>>>> fe5bf2d (event manage)
        <h4 className="textHeading-1">{eventData[0].name}</h4>
=======
        <h4 className="textHeading-1">{event?.name}</h4>
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
        <div className="event-model-container">
          {eventdata?.map((event, index) => {
            const asset = eventAssets[event.slug] || {};
            return (
              <div key={index} className="event-model-card">
                <div className="modal-img">
                  <img
                    src={event.imageURL}
                    alt={event.name}
                    width={asset.width || "100%"} // fallback to 100%
                  />
                </div>
                <p className="card-text">
                  {formatDateRange(event.startDate, event.endDate)}
                </p>
                <div className="event-model-btn">
                  {event.slug !== "burunu-boma" && (
                    <a
                      href={
                        event.slug === "west-end-meatfish-mania"
                          ? `/west-end-meat-fish/register/${event.id}`
                          : "/register"
                      }
                      className={`${new Date(event.endDate) < new Date()
                        ? "disabled-new"
                        : "btn-register"
                        }`}
                    >
                      {new Date(event.endDate) < new Date()
                        ? "Event Closed"
                        : "Register"}
                    </a>
                  )}
                  <Link
                    to={`/tournaments/${event.slug}`}
                    className="btn-learn-more"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>

  );
}
