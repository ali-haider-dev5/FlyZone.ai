import React from "react";
import { MyProfileWrapper } from "./style";
import { FaCamera } from "react-icons/fa";
import Avatar from "react-avatar";
import ProfileImage from "../../../assets/images/profile/profile.svg";
import {
  FaUser,
  FaBirthdayCake,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const profileDetails = [
  { icon: <FaUser color="#0584FA" size={20} />, text: "Male" },
  {
    icon: <FaBirthdayCake color="#0584FA" size={20} />,
    text: "Born June 26, 1980",
  },
  {
    icon: <FaMapMarkerAlt color="#0584FA" size={20} />,
    text: "2239 Hog Camp Road",
  },
  {
    icon: <FaEnvelope color="#0584FA" size={20} />,
    text: "charles5182@ummoh.com",
  },
  {
    icon: <FaPhoneAlt color="#0584FA" size={20} />,
    text: "+33757005467",
    isLast: true,
  },
];

function MyProfile() {
  return (
    <MyProfileWrapper>
      <div className="d-flex flex-column">
        <div className="edit-profile">
          <button>Edit Profile</button>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-center align-items-start form-data">
          <div className=" profile-data d-flex flex-column justify-content-center align-items-center">
            <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center profile-data-img">
              <div className="profile-data-img-wrapper">
                <Avatar
                  size="120"
                  name="Sameen"
                  src={ProfileImage}
                  round={true}
                  className="profile-avatar"
                />
                <div className="overlay">
                  <div className="overlay-content">
                    <FaCamera size={20} />
                    {/* or use a react-icon */}
                    <div>Click to change the photo</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-name">Charles Deo</div>

            <div className="profile-info w-100">
              {profileDetails.map(({ icon, text, isLast }, index) => (
                <div
                  key={index}
                  className={`d-flex align-items-center gap-2 ${
                    isLast ? "mb-4 info-last-item" : "info-item"
                  }`}
                >
                  {icon}
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PROFILE FORM */}
          <div className=" profile-form">
            <section className="profile-form-section">
              <div className=" profile-form-container bg-white">
                <form className="form-c mt-5" encType="multipart/form-data">
                  <div className="row mt-4">
                    {/* First Name */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">First Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Hafsa"
                          // defaultValue="Hafsa"
                        />
                      </div>
                    </div>

                    {/* Last Name */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">Last Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Saleem"
                          // defaultValue="Saleem"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="col-md-12">
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="hafsasaaleem123456@gmail.com"
                          // defaultValue="hafsasaaleem123456@gmail.com"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="col-md-12">
                      <div className="mb-3">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Address"
                        />
                      </div>
                    </div>

                    {/* City */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter City"
                        />
                      </div>
                    </div>

                    {/* State */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter State"
                        />
                      </div>
                    </div>

                    {/* Zip Code */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">Zip</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Zip"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input
                          type="number"
                          className="form-control"
                          placeholder="Enter Phone"
                        />
                      </div>
                    </div>

                    {/* Boat Name */}
                    <div className="col-md-6 col-sm-12">
                      <div className="mb-3">
                        <label className="form-label">Boat Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Boat Name"
                        />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>
      </div>
    </MyProfileWrapper>
  );
}

export default MyProfile;
