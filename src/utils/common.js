import Start1 from "../assets/images/start-heo-img-1.png";
import Start2 from "../assets/images/start-heo-img-2.png";
import axios from "axios";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "./helpers.js";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const StarImages = [
  { src: Start1, className: "start-1" },
  { src: Start1, className: "start-2" },
  { src: Start2, className: "start-3" },
];

const checkIsUserLoggedIn = async (navigate) => {
  const tokenValidation = await getTokenFromLocalStorage();
  if (!tokenValidation?.token) {
    localStorage.clear();
    navigate("/login");
    return;
  }

  const isAdmin = await IsAdminLoggedIn();
  if (!isAdmin) {
    navigate("/");
  }
};

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.REACT_APP_DEV_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});
const uploadImageToServer = async (file, token) => {
  try {
    const cleanedName = file.name.replace(/\s+/g, "_");
    const renamedFile = new File([file], cleanedName, { type: file.type });

    const formData = new FormData();
    formData.append("file", renamedFile);

    const uploadRes = await axios.post(
      `${process.env.REACT_APP_DEV_URL}/upload/image`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (uploadRes?.data?.url) {
      const uploadUrl = process.env.REACT_APP_DEV_URL.replace(/\/api\/?$/, "");
      return encodeURI(`${uploadUrl}${uploadRes.data.url}`);
    } else {
      return null;
    }
  } catch (err) {
    console.error("Image upload error:", err);
    return null;
  }
};

export { baseQuery, checkIsUserLoggedIn, StarImages, uploadImageToServer };
