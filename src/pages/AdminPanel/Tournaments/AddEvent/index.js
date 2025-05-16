import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { LuClock8 } from "react-icons/lu";
import { useCreateTournamentEventForAdminMutation } from "../../../../features/tournaments/api";
import { ToastContainer, toast } from "react-toastify";
import { FiPlus } from "react-icons/fi";
import Button from "../../../../components/Button/index";
import { AddEventWrapper, InputWrapper } from "./style";
import { FileUpload } from "../../../../components/FileUpload/index";
import { RiDeleteBin6Line } from "react-icons/ri";

// Input Field
const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
}) => (
  <InputWrapper>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input type={type} placeholder={placeholder} {...extraProps} />
    )}
  </InputWrapper>
);

// Time Input
const TimeInput = ({ label, placeholder, extraProps = {} }) => (
  <InputWrapper>
    <label>{label}</label>
    <span className="d-flex gap-3 align-items-center">
      <input placeholder={placeholder} {...extraProps} />
      <span className="clock-icon">
        <LuClock8 />
      </span>
    </span>
  </InputWrapper>
);

// Schedule Wrapper
const ScheduleSection = ({ title, children, notVisible }) => (
  <div className="event-box">
    <h5>{title}</h5>
    {children}
    {!notVisible && (
      <div className="action-box d-flex justify-content-between">
        <div className="cursor-pointer">
          <FiPlus /> Add Information
        </div>
        <div className="text-underline">Remove Section</div>
      </div>
    )}
  </div>
);

// Day Fishing Block
const DayFishingSection = ({ id, index, onRemove, data, onChange }) => {
  const handleInputChange = (field, value) => {
    onChange(id, field, value);
  };

  return (
    <div className="col-lg-6 col-md-12 mb-4">
      <div className="bg-white p-3 rounded">
        <div className="d-flex flex-row justify-content-between align-items-center mb-3">
          <h6>{`Day ${index + 1} Fishing`}</h6>
          <RiDeleteBin6Line
            className="text-danger cursor-pointer"
            onClick={() => onRemove(id)}
          />
        </div>
        <InputField label="Day" type="date" placeholder="Pick a date">
          <input
            type="date"
            value={data.date}
            onChange={(e) => handleInputChange("date", e.target.value)}
          />
        </InputField>
        <div className="d-flex gap-2">
          <TimeInput
            label="Call for 'Lines In'"
            placeholder="6:00PM"
            extraProps={{
              value: data.linesIn,
              onChange: (e) => handleInputChange("linesIn", e.target.value),
            }}
          />
          <TimeInput
            label="Lines Out"
            placeholder="6:00PM"
            extraProps={{
              value: data.linesOut,
              onChange: (e) => handleInputChange("linesOut", e.target.value),
            }}
          />
        </div>
        <TimeInput
          label="All boats must be back"
          placeholder="6:00PM"
          extraProps={{
            value: data.boatsBack,
            onChange: (e) => handleInputChange("boatsBack", e.target.value),
          }}
        />
        <TimeInput
          label="Scale open"
          placeholder="5:30PM"
          extraProps={{
            value: data.scaleOpen,
            onChange: (e) => handleInputChange("scaleOpen", e.target.value),
          }}
        />
      </div>
    </div>
  );
};

const Index = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [createTournamentEvent] = useCreateTournamentEventForAdminMutation();
  const [eventDays, setEventDays] = useState([
    {
      id: 1,
      date: "",
      linesIn: "",
      linesOut: "",
      boatsBack: "",
      scaleOpen: "",
    },
  ]);
  const [lastId, setLastId] = useState(1);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [schedule, setSchedule] = useState({
    date: "",
    registrationTime: "",
    captainsMeetingTime: "",
  });

  const [awardsTime, setAwardsTime] = useState("");

  const [dinner, setDinner] = useState({
    time: "",
    description: "",
  });
  const [rules, setRules] = useState({
    description: "",
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const pathSegments = location.pathname.split("/");
  const tournamentId = pathSegments[5];
  const [imageUrl, setImageUrl] = useState("");

  const handleImageUpload = (url) => {
    setImageUrl(url);
  };

  const onSubmit = async (data) => {
    const finalPayload = {
      ...data,
      parentTournamentId: tournamentId,
      imageURL: imageUrl,
      eventDays,
      schedule,
      awardsTime,
      dinner,
      rules,
    };

    console.log("Submitted Data:", finalPayload);
    toast.success("Data logged to console!");
  };

  const handleAddDay = () => {
    const newId = lastId + 1;
    setEventDays((prev) => [
      ...prev,
      {
        id: newId,
        date: "",
        linesIn: "",
        linesOut: "",
        boatsBack: "",
        scaleOpen: "",
      },
    ]);
    setLastId(newId);
  };

  const handleRemoveDay = (idToRemove) => {
    setEventDays((prev) => prev.filter((day) => day.id !== idToRemove));
  };

  const handleDayChange = (id, field, value) => {
    setEventDays((prev) =>
      prev.map((day) => (day.id === id ? { ...day, [field]: value } : day))
    );
  };

  const handleScheduleChange = (field, value) => {
    setSchedule((prev) => ({ ...prev, [field]: value }));
  };

  const handleDinnerChange = (field, value) => {
    setDinner((prev) => ({ ...prev, [field]: value }));
  };

  const handleRulesChange = (field, value) => {
    setRules((prev) => ({ ...prev, [field]: value }));
  };

  // Function to handle image upload
  const handleImageUploaded = (url) => {
    setUploadedImageUrl(url);
  };
  return (
    <AddEventWrapper>
      <ToastContainer />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="mb-0">
            {" "}
            <IoMdArrowBack
              className="cursor-pointer"
              onClick={() => navigate(-1)}
            />
            Add New Event
          </h4>
          <Button startIcon={<FiPlus />} type="submit" text="Create Event" />
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="event-box">
              <h5>Basic Information</h5>
              <InputField
                label="Event Name"
                placeholder="Write Event Name Here"
                extraProps={register("name", { required: "Name is required" })}
              />
              <InputField label="Date">
                <>
                  <input
                    type="date"
                    {...register("startDate", {
                      required: "Start date is required",
                    })}
                  />
                  <span>to</span>
                  <input
                    type="date"
                    {...register("endDate", {
                      required: "End date is required",
                    })}
                  />
                </>
              </InputField>
              <InputWrapper marginBottom="0">
                <label>Description</label>
                <textarea
                  rows="5"
                  placeholder="Write description here"
                  {...register("description", {
                    required: "Description is required",
                  })}
                />
              </InputWrapper>
            </div>
          </div>
          <div className="col-md-6">
            <ScheduleSection title="Upload Photo" notVisible>
              <FileUpload onImageUploaded={handleImageUpload} isMulti={true} />
            </ScheduleSection>
          </div>
        </div>
      </form>

      {/* Schedule of Events */}
      <div className="row">
        <div className="col-md-12">
          <ScheduleSection title="Schedule of Events">
            <InputField label="Date" type="date">
              <input
                type="date"
                value={schedule.date}
                onChange={(e) => handleScheduleChange("date", e.target.value)}
              />
            </InputField>
            <TimeInput
              label="Registration and Bag Pick up Time"
              placeholder="6:00PM"
              extraProps={{
                value: schedule.registrationTime,
                onChange: (e) =>
                  handleScheduleChange("registrationTime", e.target.value),
              }}
            />
            <TimeInput
              label="Captain’s Meeting"
              placeholder="6:00PM"
              extraProps={{
                value: schedule.captainsMeetingTime,
                onChange: (e) =>
                  handleScheduleChange("captainsMeetingTime", e.target.value),
              }}
            />
          </ScheduleSection>
        </div>
      </div>

      {/* Event Days */}
      <div className="event-box">
        <div className="d-flex justify-content-between mb-3">
          <h5>Event Days</h5>
          <button className="btn add-days" onClick={handleAddDay}>
            <FiPlus /> Add Day
          </button>
        </div>
        <div className="row">
          {eventDays.map((day, index) => (
            <DayFishingSection
              key={day.id}
              id={day.id}
              index={index}
              data={day}
              onRemove={handleRemoveDay}
              onChange={handleDayChange}
            />
          ))}
        </div>
      </div>

      {/* Awards and Dinner */}
      <ScheduleSection title="Awards ceremony">
        <TimeInput
          label="Time"
          placeholder="6:00PM"
          extraProps={{
            value: awardsTime,
            onChange: (e) => setAwardsTime(e.target.value),
          }}
        />
      </ScheduleSection>

      <ScheduleSection title="Dinner">
        <TimeInput
          label="Time"
          placeholder="6:00PM"
          extraProps={{
            value: dinner.time,
            onChange: (e) => handleDinnerChange("time", e.target.value),
          }}
        />
        <InputWrapper marginBottom="0">
          <label>Description</label>
          <textarea
            rows="5"
            placeholder="Write Event Name Here"
            value={dinner.description}
            onChange={(e) => handleDinnerChange("description", e.target.value)}
          />
        </InputWrapper>
      </ScheduleSection>

      <ScheduleSection title="Rules">
        <InputWrapper marginBottom="0">
          <label>Description</label>
          <textarea
            rows="5"
            placeholder="Write Rules Here"
            value={rules.description}
            onChange={(e) => handleRulesChange("description", e.target.value)}
          />
        </InputWrapper>
      </ScheduleSection>

      {/* Divider */}
      <div className="d-flex justify-content-center align-items-center my-4">
        <button
          className="btn btn-outline-primary load-more-btnn m-auto"
          onClick={handleSubmit(onSubmit)}
        >
          Add Data
        </button>
      </div>
      {/* <div className="add-divider">
        <div className="add-divider-left"></div>
        <button className="btn add-section-button">
          <FiPlus /> Add Section
        </button>
        <div className="add-divider-right"></div>
      </div> */}
    </AddEventWrapper>
  );
};

export default Index;
