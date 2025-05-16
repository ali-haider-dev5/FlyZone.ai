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
import Modal from "../../../../components/Modal";
import AddFieldModalContent from "../../../../components/Tournament/AddFieldModalContent";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import DynamicFields from "../../../../components/Tournament/DynamicInputFields";

// Input Field
export const InputField = ({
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
const ScheduleSection = ({ title, children, notVisible, onAdd, onRemove }) => (
  <div className="event-box">
    <h5>{title}</h5>
    {children}
    {!notVisible && (
      <div className="action-box d-flex justify-content-between">
        <div className="cursor-pointer" onClick={onAdd}>
          <FiPlus /> Add Information
        </div>
        <div className="text-underline" onClick={onRemove}>
          Remove Section
        </div>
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
  const [scheduleCustomFields, setScheduleCustomFields] = useState([]);
  const [showFieldModal, setShowFieldModal] = useState(false);
  const [awardsCustomFields, setAwardsCustomFields] = useState([]);
  const [showAwardsModal, setShowAwardsModal] = useState(false);
  const [dinnerCustomFields, setDinnerCustomFields] = useState([]);
  const [rulesCustomFields, setRulesCustomFields] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDinnerModal, setShowDinnerModal] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [tournamentLogo, setTournamentLogo] = useState("");
  const [eventLogos, setEventLogos] = useState([]);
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
  const { register, handleSubmit, reset } = useForm();
  const pathSegments = location.pathname.split("/");
  const tournamentId = pathSegments[5];

  const onSubmit = async (data) => {
    console.log("tornament logo", tournamentLogo);
    console.log("tornament logo", data);

    setIsSubmitting(true);
    try {
      const finalPayload = {
        name: data.name,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate,
        parentTournamentId: tournamentId,
        imageURL: tournamentLogo,

        // imageUrl: [
        //   ...(tournamentLogo
        //     ? [{ title: "Tournament Logo", imageUrl: tournamentLogo }]
        //     : []),
        //   ...eventLogos.map((url) => ({
        //     title: "Event Logo",
        //     imageUrl: typeof url === "string" ? url : url[0],
        //   })),
        // ],
        scheduleOfEvents: [
          {
            label: "Date",
            value: schedule.date,
          },
          {
            label: "Registration and Bag Pick up Time",
            value: schedule.registrationTime,
          },
          {
            label: "Captain’s Meeting",
            value: schedule.captainsMeetingTime,
          },
          ...scheduleCustomFields.map(({ label, value }) => ({
            label,
            value,
          })),
        ],
        eventDays: eventDays.map((day) => ({
          date: day.date,
          linesIn: day.linesIn,
          linesOut: day.linesOut,
          boatsBack: day.boatsBack,
          scaleOpen: day.scaleOpen,
        })),
        awardsCeremony: [
          {
            label: "Time",
            value: awardsTime,
          },
          ...awardsCustomFields.map(({ label, value }) => ({ label, value })),
        ],
        dinnerCeremony: [
          {
            label: "Time",
            value: dinner.time,
          },
          {
            label: "Description",
            value: dinner.description,
          },
          ...dinnerCustomFields.map(({ label, value }) => ({ label, value })),
        ],
        rules: [
          {
            label: "Description",
            value: rules.description,
          },
          ...rulesCustomFields.map(({ label, value }) => ({ label, value })),
        ],
      };

      // const prodPayload = {
      //   name: data.name,
      //   description: data.description,
      //   startDate: data.startDate,
      //   endDate: data.endDate,
      //   parentTournamentId: tournamentId,
      //   ImageURL: tournamentLogo,
      // };
      console.log("payload", finalPayload);
      const res = await createTournamentEvent(finalPayload).unwrap();
      console.log(res);
      if (res.success === true) {
        toast.success("Event created successfully!");
        reset();
        setUploadedImageUrl([]);
        setSchedule({
          date: "",
          registrationTime: "",
          captainsMeetingTime: "",
        });
        setEventDays([
          {
            id: 1,
            date: "",
            linesIn: "",
            linesOut: "",
            boatsBack: "",
            scaleOpen: "",
          },
        ]);
        setLastId(1);
        setScheduleCustomFields([]);
        setAwardsTime("");
        setAwardsCustomFields([]);
        setDinner({ time: "", description: "" });
        setDinnerCustomFields([]);
        setRules({ description: "" });
        setRulesCustomFields([]);
      }
    } catch (error) {
      const message =
        error?.data?.message || error?.message || "Failed to create event.";

      toast.error(message);
      console.error("Event creation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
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
  const handleImageUpload = (url) => {
    if (Array.isArray(url)) {
      setUploadedImageUrl(url.map((u) => (Array.isArray(u) ? u[0] : u)));
    } else {
      setUploadedImageUrl([url]);
    }
  };

  const handleAddScheduleField = (field) => {
    setScheduleCustomFields((prev) => [...prev, field]);
    setShowFieldModal(false);
  };

  const handleRemoveScheduleField = () => {
    setScheduleCustomFields((prev) => prev.slice(0, -1));
  };
  const handleAddAwardsField = (field) => {
    setAwardsCustomFields((prev) => [...prev, field]);
    setShowAwardsModal(false);
  };

  const handleRemoveAwardsField = () => {
    setAwardsCustomFields((prev) => prev.slice(0, -1));
  };

  // Dinner
  const handleAddDinnerField = (field) => {
    setDinnerCustomFields((prev) => [...prev, field]);
    setShowDinnerModal(false);
  };

  const handleRemoveDinnerField = () => {
    setDinnerCustomFields((prev) => prev.slice(0, -1));
  };

  // Rules
  const handleAddRulesField = (field) => {
    setRulesCustomFields((prev) => [...prev, field]);
    setShowRulesModal(false);
  };

  const handleRemoveRulesField = () => {
    setRulesCustomFields((prev) => prev.slice(0, -1));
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
            <ScheduleSection title="Upload Tournament Logo" notVisible>
              <FileUpload
                isMulti={false}
                onImageUploaded={(url) => setTournamentLogo(url)}
              />
            </ScheduleSection>
          </div>

          {/* <div className="col-md-6">
            <ScheduleSection title="Upload Event Logo" notVisible>
              <FileUpload
                isMulti={true}
                onImageUploaded={(urls) =>
                  setEventLogos(Array.isArray(urls) ? urls : [urls])
                }
              />
            </ScheduleSection>
          </div> */}
        </div>
      </form>

      {/* Schedule of Events */}
      <div className="row">
        <div className="col-md-12">
          <ScheduleSection
            title="Schedule of Events"
            onAdd={() => setShowFieldModal(true)}
            onRemove={handleRemoveScheduleField}
          >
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

            <DynamicFields
              fields={scheduleCustomFields}
              onChange={setScheduleCustomFields}
            />
          </ScheduleSection>
          <Modal
            show={showFieldModal}
            handleClose={() => setShowFieldModal(false)}
            handleSave={() => {}}
            header
            footer={false}
            headerTitle="Add Schedule Field"
          >
            <AddFieldModalContent onSave={handleAddScheduleField} />
          </Modal>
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
      <ScheduleSection
        title="Awards ceremony"
        onAdd={() => setShowAwardsModal(true)}
        onRemove={handleRemoveAwardsField}
      >
        <TimeInput
          label="Time"
          placeholder="6:00PM"
          extraProps={{
            value: awardsTime,
            onChange: (e) => setAwardsTime(e.target.value),
          }}
        />
        <DynamicFields
          fields={awardsCustomFields}
          onChange={setAwardsCustomFields}
        />
        <Modal
          show={showAwardsModal}
          handleClose={() => setShowAwardsModal(false)}
          handleSave={() => {}}
          header
          footer={false}
          headerTitle="Add Awards Field"
        >
          <AddFieldModalContent onSave={handleAddAwardsField} />
        </Modal>
      </ScheduleSection>

      <ScheduleSection
        title="Dinner"
        onAdd={() => setShowDinnerModal(true)}
        onRemove={handleRemoveDinnerField}
      >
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

        <DynamicFields
          fields={dinnerCustomFields}
          onChange={setDinnerCustomFields}
        />
        <Modal
          show={showDinnerModal}
          handleClose={() => setShowDinnerModal(false)}
          handleSave={() => {}}
          header
          footer={false}
          headerTitle="Add Dinner Field"
        >
          <AddFieldModalContent onSave={handleAddDinnerField} />
        </Modal>
      </ScheduleSection>
      <ScheduleSection
        title="Rules"
        onAdd={() => setShowRulesModal(true)}
        onRemove={handleRemoveRulesField}
      >
        <InputWrapper marginBottom="0">
          <label>Description</label>
          <textarea
            rows="5"
            placeholder="Write Rules Here"
            value={rules.description}
            onChange={(e) => handleRulesChange("description", e.target.value)}
          />
        </InputWrapper>

        <DynamicFields
          fields={rulesCustomFields}
          onChange={setRulesCustomFields}
        />
        <Modal
          show={showRulesModal}
          handleClose={() => setShowRulesModal(false)}
          handleSave={() => {}}
          header
          footer={false}
          headerTitle="Add Rules Field"
        >
          <AddFieldModalContent onSave={handleAddRulesField} />
        </Modal>
      </ScheduleSection>

      {/* Divider */}
      <div className="d-flex justify-content-center align-items-center my-4">
        <button
          className="btn btn-outline-primary load-more-btnn m-auto d-flex align-items-center gap-2"
          onClick={handleSubmit(onSubmit)}
          type="button"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span
              className="spinner-border spinner-border-sm"
              role="status"
              aria-hidden="true"
            ></span>
          ) : (
            <span>Add Data</span>
          )}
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
