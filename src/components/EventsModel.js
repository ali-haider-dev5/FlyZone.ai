import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Modal from '../components/Modal';

import "../assets/css/eventModel.css";
import BlueMarlin from "../assets/images/blue-marlin.png";
import Camp from "../assets/images/camp.png";
import ClubClayClassicImage from "../assets/images/Chub-Cay-Classic.png";
import ChubClayInvitationsImage from "../assets/images/Chub-Cay-Invitational.png";
import ChubClayOpenImage from "../assets/images/Chub-Cay-Open.png";
import WestEndMadnessImage from "../assets/images/West_End_Meatfish_Madness_Compressed__1___1_-removebg.png";
import WestEndMeatfishImage from "../assets/images/West-End-Meatfish-Mania_large.png";

const navLinks = {
    Wahoo: [
        { path: "/tournaments/wahoo-open", title: "January 16th to 18th 2025", image: BlueMarlin, width: "100%", register: false, name: "Wahoo Events" },
        { path: "/tournaments/championship", title: "February 13th to 15th 2025", image: Camp, width: "53%", register: false },
    ],
    Chub: [
        { path: "/tournaments/chub-cay-classic", title: "March 13th to 15th, 2025", image: ClubClayClassicImage, width: "70%", register: true, name: "Chub Cay Events" },
        { path: "/tournaments/chub-cay-open", title: "March 27th to 29th, 2025", image: ChubClayOpenImage, width: "53%", register: true },
        { path: "/tournaments/chub-cay-invitational", title: "April 11th to 13th, 2025", image: ChubClayInvitationsImage, width: "70%", register: true },
    ],
    West: [
        { path: "/tournaments/west-end-meatfish-madness", title: "April 24th to 26th, 2025", image: WestEndMadnessImage, width: "80%", register: true, name: "West And MeatFish Events" },
        { path: "/tournaments/west-end-meatfish-mania", title: "May 8th to 10th, 2025", image: WestEndMeatfishImage, width: "71%", register: true, name: "West And MeatFish" },
    ],
};

export default function EventsModal({ event, onClose }) {
    const navigate = useNavigate()
    const [isModalVisible, setModalVisible] = useState(true);
    const modalRef = useRef(null);
    const eventData = navLinks[event];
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
    const handleRegisterForm = () => {
        if (eventData[1].path === "/tournaments/chub-clay-open") {
            navigate('/register')
            setModalVisible(false)
        }
    }

    return (
        <Modal show={isModalVisible} centered>
            {/* <div className="modal-backdrop"> */}
            <div className="modal-container3" ref={modalRef}>
                <h4 className="textHeading-1">
                    {eventData[0].name}
                </h4>
                <div className="event-model-container">
                    {eventData.map((event, index) => (
                        <div key={index} className="event-model-card">
                            <div className="modal-img">
                                <img src={event.image} alt={event.title} width={event.width} />
                            </div>
                            <p className="card-text">{event.title}</p>
                            <div className="event-model-btn">
                                <a
                                    href={
                                        event.name === "West And MeatFish Events"
                                            ? "/west-end-meat/register/2"
                                            : event.name === "West And MeatFish"
                                                ? "/west-end-meat/register/3"
                                                : "/register"
                                    }
                                    className={`${event.register ? "btn-register" : "disabled-new"}`}
                                >
                                    Register
                                </a>



                                <a href={event.path} className="btn-learn-more">Learn More</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* </div> */}
        </Modal>
    );
}