
import React , {useState} from "react";
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import ForumImg from "../../assets/images/forum-img.png";
import BlueMarlin from "../../assets/images/blue-marlin.png";
import Camp from "../../assets/images/camp.png";
import ClubClayClassicImage from "../../assets/images/Chub-Cay-Classic.png";
import ChubClayInvitationsImage from "../../assets/images/Chub-Cay-Invitational.png";
import ChubClayOpenImage from "../../assets/images/Chub-Cay-Open.png";
import WestEndMadnessImage from "../../assets/images/West_End_Meatfish_Madness_Compressed__1___1_-removebg.png";
import WestEndMeatfishImage from "../../assets/images/West-End-Meatfish-Mania_large.png";
import { UserAvatar } from "../../components/userAvater";
import addressImg from "../../assets/images/profile/address.svg";
import phoneImg from "../../assets/images/profile/phone.svg";
import BoatImg from "../../assets/images/profile/boat-icon.svg";

import { useSelector } from "react-redux";
import "../../assets/css/profile.css";
import { Modal } from "react-bootstrap";
import Gallery01 from "../../assets/images/new/gallery-01.png";
import Gallery02 from "../../assets/images/new/gallery-02.png";
import Gallery03 from "../../assets/images/new/gallery-03.png";
import Gallery04 from "../../assets/images/new/gallery-04.png";
import Gallery05 from "../../assets/images/new/gallery-05.png";
import Gallery06 from "../../assets/images/new/gallery-06.png";
import Gallery07 from "../../assets/images/new/gallery-07.png";
import Gallery08 from "../../assets/images/new/gallery-08.png";
import Image8 from "../../assets/images/new/image8.png";
import Image9 from "../../assets/images/new/image9.png";
import Image10 from "../../assets/images/new/10.png";
import Image12 from "../../assets/images/new/12.png";
import Image13 from "../../assets/images/new/13.png";
import Image14 from "../../assets/images/new/14.png";
import Image16 from "../../assets/images/new/16.png";
import Image17 from "../../assets/images/new/17.png";
import Image18 from "../../assets/images/new/18.png";
export default function Profile() {
  const userData = useSelector((state) => state.user?.user);
  const [user, setUser] = useState(userData);
  const [modalImage, setModalImage] = useState(null);
  const [showModel, setShowModel] = useState(false);

  // Function to open modal
  const openModal = (src) => {
    setModalImage(src);
    setShowModel(true);
  };


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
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

    <>
      <MiniNavbar />
      <MainNavbar />
      <div className="container mt-4">
        <div className="main-forum-detail p-5">
          <div className="d-flex  flex-column  justify-content-center text-center">
            <div>
              <img src={ForumImg} alt="forum" width={100} className="profile-img" />
            </div>
            <div >
              <h1>Fatima Arshad</h1>
              <p>Fishing Fishing</p>
            </div>
          </div>
          <hr></hr>
          <div>
            <h1>Contact Info</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>
          <h1>About Me</h1>

          <div className="d-flex gap-3">
            <div>
              <img />
              <p>williammorriss@flyzone.com</p>
            </div>
            <div>
              <img />
              <p>williammorriss@flyzone.com</p>
            </div>
            <div>
              <img />
              <p>williammorriss@flyzone.com</p>
            </div>
          </div>
          <div>
            <h1>Events</h1>
            <div className="modal-body event-model-container">
              {eventData.map((event, index) => (
                <div key={index} className="event-model-card">
                  <div className="modal-img">
                    <img src={event.image} alt={event.title} width={event.width} />
                  </div>
                  <p className="card-text">{event.title}</p>
                  <div className="event-model-btn">
                    <a href={event.path} className="btn-register">Register</a>
                    <a href={event.path} className="btn-learn-more">Learn More</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h1>Events</h1>
            <div class="container d-flex justify-content-center ">
        <div class="left-body">
          <div class="gallery-container">
            <img
              src={Gallery01}
              alt="Image 1"
              class="image-1"
              onClick={() => openModal(Gallery01)}
            />
            <img
              src={Gallery05}
              alt="Image 2"
              class="image-2"
              onClick={() => openModal(Gallery05)}
            />
            <img
              src={Gallery04}
              alt="Image 3"
              class="image-3"
              onClick={() => openModal(Gallery04)}
            />
            <img
              src={Gallery06}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Gallery06)}
            />
            <img
              src={Image12}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image12)}
            />
            <img
              src={Image16}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image16)}
            />
            <img
              src={Image17}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image17)}
            />
            <img
              src={Image18}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image18)}
            />
          </div>
        </div>

        <div class="right-body">
          <div class="gallery-container">
            <img
              src={Gallery02}
              alt="Image 1"
              class="image-6"
              onClick={() => openModal(Gallery02)}
            />
            <img
              src={Gallery03}
              alt="Image 2"
              class="image-2"
              onClick={() => openModal(Gallery03)}
            />
            <img
              src={Image8}
              alt="Image 3"
              class="image-8"
              onClick={() => openModal(Image8)}
            />
            <img
              src={Image9}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image9)}
            />
            <img
              src={Gallery08}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Gallery08)}
            />

            <img
              src={Image10}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image10)}
            />
            <img
              src={Gallery07}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Gallery07)}
            />
            <img
              src={Image13}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image13)}
            />
            <img
              src={Image14}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image14)}
            />
          </div>
        </div>
      </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
