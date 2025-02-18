import React, { useState, useEffect, useRef } from "react";
import "../assets/css/eventModel.css";
import BlueMarlin from "../assets/images/blue-marlin.png";
import Camp from "../assets/images/camp.png";
import ClubClayClassicImage from "../assets/images/Chub-Cay-Classic.png";
import ChubClayInvitationsImage from "../assets/images/Chub-Cay-Invitational.png";
import ChubClayOpenImage from "../assets/images/Chub-Cay-Open.png";
import WestEndMadnessImage from "../assets/images/West_End_Meatfish_Madness_Compressed__1___1_-removebg.png";
import WestEndMeatfishImage from "../assets/images/West-End-Meatfish-Mania_large.png";

const eventDetail = {
    Wahoo: { path: "/tournaments/blue-marlin-cove", title: "Wahoo" },
    Chub: { path: "/tournaments/chub-clay", title: "Chub Cay" },
    West: { path: "/tournaments/west-end-meatfish", title: "West End Meat" },
};

const navLinks = {
    Wahoo: [
        { path: "/tournaments/blue-marlin-cove-wahoo-open", title: "January 16th to 18th 2025", image: BlueMarlin, width: "100%" },
        { path: "/tournaments/blue-marlin-cove-championship", title: "February 13th to 15th 2025", image: Camp, width: "53%" },
    ],
    Chub: [
        { path: "/tournaments/chub-clay-classic", title: "March 13th to 15th, 2025", image: ClubClayClassicImage, width: "70%" },
        { path: "/tournaments/chub-clay-open", title: "March 27th to 29th, 2025", image: ChubClayOpenImage, width: "53%" },
        { path: "/tournaments/chub-clay-invitational", title: "April 11th to 13th, 2025", image: ChubClayInvitationsImage, width: "70%" },
    ],
    West: [
        { path: "/tournaments/west-end-meatfish-madness", title: "April 24th to 26th, 2025", image: WestEndMadnessImage, width: "80%" },
        { path: "/tournaments/west-end-meatfish-mania", title: "May 8th to 10th, 2025", image: WestEndMeatfishImage, width: "71%" },
    ],
};

export default function EventsModal({ event, onClose }) {
    const [isModalVisible, setModalVisible] = useState(true);
    const modalRef = useRef(null);

    const eventData = navLinks[event];
    const eventTitle = eventDetail[event];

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

    if (!isModalVisible || !eventData) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-container3" ref={modalRef}>
                <h4 className="textHeading-1">
                    {eventTitle.title}
                </h4>
                <div className="modal-body event-model-container">
                    {eventData.map((event, index) => (
                        <div key={index} className="event-model-card">
                            <div className="modal-img">
                                <img src={event.image} alt={event.title} width={event.width} />
                            </div>
                            <p className="card-text">{event.title}</p>
                            <div className="event-model-btn">
                                <a href={eventTitle.path} className="btn-register">Register</a>
                                <a href={eventTitle.path} className="btn-learn-more">Learn More</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
