import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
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

import {
  useGetOneUserMutation,
  useUpdateUserMutation,
  useUploadImageMutation,
} from "../../../features/user/api";

function MyProfile() {
  const token = useSelector((state) => state?.user?.token);
  const userId = useSelector((state) => state?.user?.user.id);

  const [isEditing, setIsEditing] = useState(false);

  const [GetUserProfile, { isLoading: isFetching, isError: fetchError }] =
    useGetOneUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

  const fileInputRef = useRef(null);

  const [userProfile, setUserProfile] = useState(null);
  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    boatName: "",
  });

  const fetchData = async () => {
    try {
      const response = await GetUserProfile({ token, id: userId }).unwrap();
      const user = response.user;
      setUserProfile(user);
      setFormValues({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        zipCode: user.zipCode || "",
        phoneNo: user.phoneNo || "",
        boatName: user.boatName || "",
      });
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  useEffect(() => {
    if (token && userId) fetchData();
  }, [token, userId]);

  if (isFetching || !userProfile) {
    return (
      <div className="loader-container">
        <span className="loader"></span>
      </div>
    );
  }
  if (fetchError) {
    return <div>Error loading profile.</div>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser({ data: formValues, token, userId }).unwrap();
      fetchData();
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
      setIsEditing(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await uploadImage({ data: formData, token }).unwrap();
      const uploadedImageUrl = response?.url || response?.data?.url;

      if (uploadedImageUrl) {
        const baseUrl = "https://api.flyzone.ai";
        const fullImageUrl = `${baseUrl}${uploadedImageUrl}`;

        await updateUser({
          data: { imageUrl: fullImageUrl },
          token,
          userId,
        }).unwrap();
      }
    } catch (err) {
      console.error("Error uploading or updating image:", err);
    }
  };

  const profileDetails = [
    { icon: <FaUser color="#0584FA" size={20} />, text: "Male" },
    {
      icon: <FaBirthdayCake color="#0584FA" size={20} />,
      text: "Born June 26, 1980",
    },
    {
      icon: <FaMapMarkerAlt color="#0584FA" size={20} />,
      text: userProfile.address,
    },
    {
      icon: <FaEnvelope color="#0584FA" size={20} />,
      text: userProfile.email,
    },
    {
      icon: <FaPhoneAlt color="#0584FA" size={20} />,
      text: userProfile.phoneNo,
      isLast: true,
    },
  ];

  return (
    <MyProfileWrapper>
      <div className="d-flex flex-column">
        <div className="edit-profile">
          <button onClick={() => setIsEditing(true)} disabled={isEditing}>
            Edit Profile
          </button>
        </div>

        <div className="d-flex flex-column flex-lg-row justify-content-center align-items-start form-data">
          <div className=" profile-data d-flex flex-column justify-content-center align-items-center">
            <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center profile-data-img">
              <div className="profile-data-img-wrapper">
                <Avatar
                  size="120"
                  className="profile-avatar"
                  name={`${userProfile.firstName} ${userProfile.lastName}`}
                  src={userProfile.imageUrl || ProfileImage}
                  round={true}
                />
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                  onChange={handleImageChange}
                />
                <div className="overlay">
                  <div
                    className="overlay-content"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FaCamera size={20} />
                    <div>Click to change the photo</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-name">{`${userProfile.firstName} ${userProfile.lastName}`}</div>

            <div className="profile-info w-100">
              {profileDetails.map(({ icon, text, isLast }, index) => (
                <div
                  key={index}
                  className={`d-flex flex-row align-items-center gap-2 ${
                    isLast ? "mb-4 info-last-item" : "info-item"
                  }`}
                >
                  <div className="icon">{icon}</div>
                  <div className="text">{text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-form flex-fill">
            <form onSubmit={handleSubmit} className="bg-white p-4 rounded">
              <div className="row g-3">
                {Object.entries(formValues).map(([field, value]) => (
                  <div className="col-md-6" key={field}>
                    <label className="form-label text-capitalize">
                      {field.replace(/([A-Z])/g, " $1")}
                    </label>
                    <input
                      name={field}
                      value={value}
                      onChange={handleChange}
                      type={field === "email" ? "email" : "text"}
                      className="form-control"
                      placeholder={field}
                      disabled={!isEditing || field === "email"}
                    />
                  </div>
                ))}
              </div>
              <div className="update-profile">
                <button type="submit" disabled={!isEditing || isUpdating}>
                  {isUpdating ? (
                    <div class="d-flex justify-content-center">
                      <div class="spinner-border" role="status"></div>
                    </div>
                  ) : (
                    "Update Profile"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MyProfileWrapper>
  );
}

export default MyProfile;
