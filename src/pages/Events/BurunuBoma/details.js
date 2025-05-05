import React, { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Select from "../../../components/Select/index";
import Button from "../../../components/Button/index";
import { AddEventWrapper } from "../../AdminPanel/Tournaments/AddEvent/style";
import Input from "../../../components/Input/index";
import EventsNavbar from "../../../components/EventsNavbar";
import Line from "../../../assets/images/line.png";
import UploadIcon from "../../../assets/icons/upload-file-icon.svg";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import { burunuBomaDetails } from "../../../utils/dummyData";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useDropzone } from "react-dropzone";
import { useGetEventBySlugMutation } from "../../../features/user/api";
import { set } from "react-hook-form";

const EventDetails = () => {
  const token = localStorage.getItem("authToken");
  const user = JSON.parse(localStorage.getItem("user"));
  const [selectSpecies, setSelectSpecies] = useState(null);
  const [speciesLimitError, setSpeciesLimitError] = useState("");
  const [speciesData, setSpeciesData] = useState([]);
  const [selectDays, setSelectDays] = useState(null);
  const [size, setSize] = useState("");
  const [isRelease, setIsRelease] = useState(false);
  // const isKept = !isRelease;
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [loadingVideoFile, setLoadingVideoFile] = useState(false);
  const [isKeptDisabled, setIsKeptDisabled] = useState(false);
  const [inputSize, setInputSize] = useState("");
  const [error, setError] = useState("");
  const [isKept, setIsKept] = useState(!isRelease);

  const location = useLocation();

  const speciesOptions = burunuBomaDetails.species.map((x) => ({
    value: x.value,
    label: x.name,
  }));

  const dayOptions = [
    { value: 1, label: "Day 1" },
    { value: 2, label: "Day 2" },
    { value: 3, label: "Day 3" },
  ];

  const parts = location.pathname.split("/");
  const slug = parts[2];
  const [EventDetail] = useGetEventBySlugMutation();
  const [event, setEvent] = useState(null);

  const fetchEvents = async () => {
    try {
      const response = await EventDetail(slug);
      if (response?.data?.success) {
        setEvent(response?.data?.tournament);
      }
    } catch (err) {}
  };
  const fetchScoreData = async () => {
    if (event?.id) {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_DEV_URL}/registration/burunu-buma/score/${event?.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.data.success) {
          setSpeciesData(response.data.scorring);
        } else {
          toast.warning(response.data.message || "Failed to fetch score.");
        }
      } catch (error) {
        console.error("Error fetching score:", error);
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [slug]);

  useEffect(() => {
    if (event) {
      fetchScoreData();
    }
  }, [event?.id]);

  const selectedSpeciesData = burunuBomaDetails.species.find(
    (x) => x.value === selectSpecies?.value
  );

  const catchLimit = selectedSpeciesData?.catchLimit || 0;
  const keepLimit = selectedSpeciesData?.keepLimit || 0;

  const alreadySubmitted = speciesData.filter(
    (x) => x.species === selectSpecies?.value
  ).length;

  const isKeptLimitReached = speciesData.filter(
    (entry) => entry.species === selectSpecies?.value && entry.isKept === true
  ).length;

  const baseScore = selectedSpeciesData?.scoreFactor || 0;
  const releasePoint = selectedSpeciesData?.releasePoint || 0;
  const scoreData = isRelease ? baseScore + releasePoint : baseScore;

  const handleVideoChange = async (file) => {
    setLoadingVideoFile(true);
    setVideoFile(file?.name);
    let uploadedVideoUrl = null;
    const videoFormData = new FormData();
    videoFormData.append("file", file);
    try {
      const uploadRes = await axios.post(
        `${process.env.REACT_APP_DEV_URL}/upload/video`,
        videoFormData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (uploadRes) {
        setUploadedVideoUrl(`https://api.flyzone.ai${uploadRes.data.url}`);
        setLoadingVideoFile(false);
      } else {
        toast.error("Video upload failed.");
      }
    } catch (err) {
      console.error("Video upload error:", err);
    }
  };
  const Loader = () => <span className="loader"></span>;

  const FileUpload = () => {
    const onDrop = useCallback((acceptedFiles) => {
      handleVideoChange(acceptedFiles[0]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      accept: {
        "video/mp4": [],
        "video/mpeg": [],
        "video/quicktime": [], // Optional: add more MIME types if needed
      },
    });

    return (
      <div className="upload-img">
        <div
          {...getRootProps()}
          className={`w-full h-40 flex flex-col items-center justify-center cursor-pointer ${
            isDragActive ? "bg-gray-100" : "bg-white"
          }`}
        >
          <input {...getInputProps()} />
          <div className="upload-box mt-4">
            {loadingVideoFile ? (
              <Loader />
            ) : (
              <>
                <img src={UploadIcon} alt="upload-icon" />
                Drag and Drop Files here or{" "}
                <span className="choose-file">Choose file</span>
                <p className="text-sm text-gray-500 mt-2">
                  Accepted formats: MP4, MPEG, MOV
                </p>
              </>
            )}
          </div>
        </div>
        {videoFile && !loadingVideoFile && (
          <small className="text-muted mt-1 d-block">
            Selected: {videoFile}
          </small>
        )}
      </div>
    );
  };

  const resetForm = () => {
    setSelectSpecies(null);
    setSelectDays(null);
    setSize("");
    setIsRelease(false);

    setVideoFile(null);
    setSpeciesLimitError("");
    setUploadedVideoUrl("");
    setInputSize("");
  };
  const handleSetSelectDays = (selected) => {
    if (!selectSpecies) {
      toast.warning("Please select species first.");
      return;
    }
  
    setSelectDays(selected);
  
    const excludedSpecies = ["blue_black_marlin", "swordfish",'sail_fish'];
    const selectedSpeciesValue = selectSpecies?.value;
  
    // If species is excluded, skip limit check and clear any previous error
    if (excludedSpecies.includes(selectedSpeciesValue)) {
      setSpeciesLimitError("");
      return;
    }
  
    const selectedSpeciesData = burunuBomaDetails.species.find(
      (s) => s.value === selectedSpeciesValue
    );
  
    const catchLimit = selectedSpeciesData?.catchLimit || 0;
  
    // Filter entries matching selected species + day
    const dayCatchCount = speciesData.filter(
      (entry) =>
        entry.species === selectedSpeciesValue && entry.day === selected.value
    ).length;
  
  
    if (dayCatchCount >= catchLimit) {
      setSpeciesLimitError(
        `Catch limit reached for ${selectSpecies.label} on ${selected.label}.`
      );
    } else {
      setSpeciesLimitError("");
    }
  };
  
  
  
  const handleSpeciesChange = (selected) => {
    setSpeciesLimitError("");
    setSelectSpecies(selected);

    const selectedData = burunuBomaDetails.species.find(
      (s) => s.value === selected?.value
    );

    const excludedSpecies = ["blue_black_marlin", "swordfish"];
    const excludedSpecie = [];
    const limit = selectedData?.catchLimit;
    const keepLimit = selectedData?.keepLimit || 0;

    const count = speciesData.filter(
      (s) => s.species === selected?.value
    ).length;

    const isKeptLimitCount = speciesData.filter(
      (entry) => entry.species === selected?.value && entry.isKept === true
    ).length;
<<<<<<< Updated upstream

    if (
      excludedSpecie.includes(selected?.value) &&
      limit !== null &&
      limit !== undefined &&
      limit <= count
    ) {
      setSpeciesLimitError(
        `Catch limit reached for ${selected.label}. You cannot submit more entries for this species.`
      );
    } else if (
      excludedSpecies.includes(selected?.value) &&
      keepLimit <= isKeptLimitCount
    ) {
      setIsKeptDisabled(true);
      setIsKept(false);
      setIsRelease(true);
    } else {
      setSpeciesLimitError("");
      setIsKeptDisabled(false);
      setIsKept(true);
      setIsRelease(false);
    }
=======
>>>>>>> Stashed changes
  };

  const handleRegisterEvent = async () => {
    if(speciesLimitError){
      return ;
    }
    if (!selectSpecies || !selectDays || !uploadedVideoUrl   ) {
      return toast.warning("Please fill all required fields.");
    }

    const excludedSpecies = [];
    // const isSizeRequired = excludedSpecies.includes(selectSpecies?.value);

    // if (isSizeRequired) {
    //   if (inputSize === "" || error) {
    //     return toast.warning(
    //       "Please add a valid size greater than 1.2 meters."
    //     );
    //   }
    // }
<<<<<<< Updated upstream
      
   
    if (
      excludedSpecies.includes(selectSpecies?.value) &&
      catchLimit !== null &&
      catchLimit !== undefined &&
      catchLimit <= alreadySubmitted
    ) {
      console.warn(`Blocked submission for species: ${selectSpecies?.label}`);
      return toast.warning(
        `Catch limit reached for ${selectSpecies.label}. You cannot submit more entries.`
      );
    }
    
=======

    // if (
    //   !excludedSpecies.includes(selectSpecies?.value) &&
    //   catchLimit !== null &&
    //   catchLimit !== undefined &&
    //   catchLimit <= alreadySubmitted
    // ) {
    //   return toast.warning(
    //     `Catch limit reached for ${selectSpecies.label}. You cannot submit more entries.`
    //   );
    // }
>>>>>>> Stashed changes

    // if (isKept) {
    //   if (
    //     excludedSpecies.includes(selectSpecies?.value) &&
    //     keepLimit <= isKeptLimitReached
    //   ) {
    //     return toast.warning(
    //       `Keep limit reached for ${selectSpecies.label}. You cannot keep more entries.`
    //     );
    //   }
    // }

    const formData1 = {
      species: selectSpecies.value,
      score: scoreData,
      day: selectDays.value,
      isRelease: isRelease,
      isKept: isKept,
      size: null,
      userId: user?.id,
      video: uploadedVideoUrl,
    };

    const formData2 = {
      species: selectSpecies.value,
      score: scoreData,
      day: selectDays.value,
      isRelease: false,
      isKept: false,
      size: null,
      userId: user?.id,
      video: uploadedVideoUrl,
    };

    const formData = excludedSpecies.includes(selectSpecies?.value)
      ? formData1
      : formData2;
    try {
    const response = await axios.put(
      `${process.env.REACT_APP_DEV_URL}/registration/burunu-buma/update`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data.success) {
      toast.success(
        "Successfully submitted video waiting approval from admin"
      );
      resetForm();
      fetchScoreData();
    }
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Something went wrong while submitting your registration.";
      toast.error(errorMessage);
    }
  };

  
  
  return (
    <div>
      <ToastContainer />
      <section className="rules-section">
        <img className="rules-bg" src={EventInformationBg} alt="fish" />
        <EventsNavbar basePath="/events" links="burunuBoma" />
        <div className="container mt-5 events-para">
          <h1 className="title">Burunu Boma Event Details</h1>
          <div className="d-flex justify-content-center my-3">
            <img src={Line} alt="line" className="responsive-line" />
          </div>

          <div className="event-details-box">
            <h2 className="text-center mb-3">Enter Details</h2>

            <div className="mb-3">
              <Select
                options={speciesOptions}
                value={selectSpecies}
                onChange={handleSpeciesChange}
                label="Select Species"
                maxWidth="100%"
              />
              {speciesLimitError && (
                <div
                  className="text-danger mt-1"
                  style={{ fontSize: "0.9rem" }}
                >
                  {speciesLimitError}
                </div>
              )}
            </div>

            <div className="mb-3">
              <Select
                options={dayOptions}
                value={selectDays}
                onChange={handleSetSelectDays}
                label="Select Day"
                maxWidth="100%"
              />
            </div>

            {/* <Input
             onChange={(e) => {
              const value = e.target.value;
              setInputSize(value);
            }}
              value={inputSize}
              type="number"
              step="0.1"
              label="Add Size in (inches)"
              disabled={
                !["blue_black_marlin", "swordfish"].includes(
                  selectSpecies?.value
                )
              }
            />

            {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>} */}

            <div className="mb-3">
              <label className="form-label d-block">Upload Video</label>
              <AddEventWrapper>
                <FileUpload />
              </AddEventWrapper>
            </div>

            <div className="d-flex gap-5">
              {["blue_black_marlin", "swordfish"].includes(
                selectSpecies?.value
              ) && (
                <>
                  <div className="form-check mt-3 detail-checkbox">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isRelease}
                      onChange={(e) => {
                        setIsRelease(e.target.checked);
                        setIsKept(!e.target.checked);
                      }}
                      // disabled={isKeptDisabled}
                    />
                    <label className="form-check-label">Is Release</label>
                  </div>

                  <div className="form-check mt-3 detail-checkbox">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isKept}
                      onChange={(e) => {
                        setIsKept(e.target.checked);
                        setIsRelease(!e.target.checked);
                      }}
                      // disabled={isKeptDisabled}
                    />
                    <label className="form-check-label">Is Kept</label>
                  </div>

                  {/* <div className="form-check mt-3 detail-checkbox">
                    {isKeptDisabled && (
                      <div
                        className="text-danger mt-1"
                        style={{ fontSize: "0.9rem" }}
                      >
                        Keep limit reached for {selectSpecies?.label}. You have
                        to release the {selectSpecies?.label}.
                      </div>
                    )}
                  </div> */}
                </>
              )}
            </div>

            <div className="my-4">
              <Button
                disabled={loadingVideoFile}
                text="Add Event"
                width="100%"
                onClick={handleRegisterEvent}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventDetails;