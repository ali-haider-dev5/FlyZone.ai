import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Select from "../../../../components/Select/index";
import { useLocation, useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { LuClock8 } from "react-icons/lu";
import {
  useCreateTournamentEventForAdminMutation,
  useGetAllScoreMutation,
} from "../../../../features/tournaments/api";
import { ToastContainer, toast } from "react-toastify";
import { FiPlus } from "react-icons/fi";
import Button from "../../../../components/Button/index";
import { AddEventWrapper, InputWrapper } from "./style";
import { FileUpload } from "../../../../components/FileUpload/index";
import { RiDeleteBin6Line } from "react-icons/ri";
import Modal from "../../../../components/Modal";
import AddFieldModalContent from "../../../../components/Tournament/AddFieldModalContent";
import DynamicFields from "../../../../components/Tournament/DynamicInputFields";
import AddCustomSectionModal from "../../../../components/Tournament/CustomSectionModal";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { EditorWrapper } from "./style";

export const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
  required = false,
}) => (
  <InputWrapper>
    <div className="d-flex flex-row align-items-center gap-2">
      <label>{label}</label>
      {required && <div style={{ color: "red" }}>*</div>}
    </div>

    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input type={type} placeholder={placeholder} {...extraProps} />
    )}
  </InputWrapper>
);

export const TimeInput = ({ label, required = false, extraProps = {} }) => {
  const { value, onChange } = extraProps || {};
  const [localValue, setLocalValue] = useState("");

  useEffect(() => {
    if (!value) return setLocalValue("");
    const dt = new Date(value);
    const hh = String(dt.getHours()).padStart(2, "0");
    const mm = String(dt.getMinutes()).padStart(2, "0");
    setLocalValue(`${hh}:${mm}`);
  }, [value]);

  const handleChange = (e) => {
    const [hh, mm] = e.target.value.split(":");
    const dt = new Date();
    dt.setHours(+hh, +mm, 0, 0);
    const iso = dt.toISOString();
    if (typeof onChange === "function") {
      onChange({ target: { value: iso } });
    }
    setLocalValue(e.target.value);
  };

  return (
    <InputWrapper>
      <div className="d-flex flex-row align-items-center gap-2">
        <label>{label}</label>
        {required && <div style={{ color: "red" }}>*</div>}
      </div>
      <span className="d-flex gap-3 align-items-center">
        <input
          type="time"
          value={localValue}
          onChange={handleChange}
          required={required}
        />
      </span>
    </InputWrapper>
  );
};

const ScheduleSection = ({
  title,
  children,
  notVisible,
  onAdd,
  onRemove,
  isCustom = false,
  required = false,
}) => (
  <div className="event-box">
    <div className="d-flex flex-row align-items-center gap-2">
      <h5>{title}</h5>
      {required && <div style={{ color: "red" }}>*</div>}
    </div>
    {children}
    {!notVisible && (
      <div className="action-box d-flex justify-content-between">
        <div className="cursor-pointer" onClick={onAdd}>
          <FiPlus /> Add Information
        </div>
        {isCustom && (
          <div className="text-underline" onClick={onRemove}>
            Remove Section
          </div>
        )}
      </div>
    )}
  </div>
);

const DayFishingSection = ({
  id,
  index,
  onRemove,
  data,
  onChange,
  required = false,
}) => {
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
        <InputField
          label="Day"
          type="date"
          placeholder="Pick a date"
          required={true}
        >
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
            required={true}
            extraProps={{
              value: data.linesIn,
              onChange: (e) => handleInputChange("linesIn", e.target.value),
            }}
          />
          <TimeInput
            label="Lines Out"
            placeholder="6:00PM"
            required={true}
            extraProps={{
              value: data.linesOut,
              onChange: (e) => handleInputChange("linesOut", e.target.value),
            }}
          />
        </div>
        <TimeInput
          label="All boats must be back"
          placeholder="6:00PM"
          required={true}
          extraProps={{
            value: data.boatsBack,
            onChange: (e) => handleInputChange("boatsBack", e.target.value),
          }}
        />
        <TimeInput
          label="Scale open"
          placeholder="5:30PM"
          required={true}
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
  const [GetAllScore] = useGetAllScoreMutation();
  const [allScore, setAllScore] = useState([]);
  const [scheduleCustomFields, setScheduleCustomFields] = useState([]);
  const [showFieldModal, setShowFieldModal] = useState(false);
  const [awardsCustomFields, setAwardsCustomFields] = useState([]);
  const [showAwardsModal, setShowAwardsModal] = useState(false);
  const [dinnerCustomFields, setDinnerCustomFields] = useState([]);
  const [rulesCustomFields, setRulesCustomFields] = useState([]);
  const [selectedRule, setSelectedRule] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDinnerModal, setShowDinnerModal] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [tournamentLogo, setTournamentLogo] = useState("");
  const [eventLogo, setEventLogo] = useState("");
  const [customSections, setCustomSections] = useState([]);
  const [showCustomSectionModal, setShowCustomSectionModal] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [showCustomFieldModal, setShowCustomFieldModal] = useState(false);

  useEffect(() => {
    setRulesCustomFields((prev) => {
      const exists = prev.some((field) => field.label === "Add Calcutta");
      if (!exists) {
        return [
          ...prev,
          {
            label: "Add Calcutta",
            value: "",
            type: "editor",
          },
        ];
      }
      return prev;
    });
  }, []);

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
  const [schedule, setSchedule] = useState({
    date: "",
    registrationTime: "",
    captainsMeetingTime: "",
  });

  const [awardsTime, setAwardsTime] = useState("");
  const [showSchedule, setShowSchedule] = useState(true);
  const [showAwards, setShowAwards] = useState(true);
  const [showDinner, setShowDinner] = useState(true);
  const [showRules, setShowRules] = useState(true);

  const [dinner, setDinner] = useState({
    time: "",
    description: "",
  });
  const [rules, setRules] = useState({
    description: "",
  });
  const { register, handleSubmit, reset, watch, setValue } = useForm({
    mode: "onChange",
  });
  const pathSegments = location.pathname.split("/");
  const tournamentId = pathSegments[5];
  useEffect(() => {
    const fetchScores = async () => {
      try {
        const response = await GetAllScore();
        setAllScore(response?.data?.scores);
      } catch (error) {
        console.error("Error fetching scores:", error);
      }
    };

    fetchScores();
  }, []);

  const validateDynamicFields = (formValues) => {
    const { name, registerationFee, description, startDate, endDate } =
      formValues;

    if (!name?.trim()) return toast.error("Event name is required.");
    if (!registerationFee) return toast.error("Registeration Fee is required.");
    if (isNaN(registerationFee) || Number(registerationFee) <= 0) {
      return toast.error("Registration Fee must be a valid positive number.");
    }
    if (!startDate) return toast.error("Start date is required.");
    if (!endDate) return toast.error("End date is required.");
    if (new Date(endDate) < new Date(startDate))
      return toast.error("End date must be after start date.");
    if (!description || description.trim().length < 10)
      return toast.error("Description must be at least 10 characters.");
    if (!eventLogo) return toast.error("Event logo is required.");
    if (!tournamentLogo) return toast.error("Tournament logo is required.");

    if (!schedule.date) return toast.error("Schedule date is required.");
    if (!schedule.registrationTime)
      return toast.error("Registration time is required.");
    if (!schedule.captainsMeetingTime)
      return toast.error("Captain’s Meeting time is required.");

    for (let i = 0; i < eventDays.length; i++) {
      const day = eventDays[i];
      if (
        !day.date ||
        !day.linesIn ||
        !day.linesOut ||
        !day.boatsBack ||
        !day.scaleOpen
      ) {
        return toast.error(`All fields are required for Day ${i + 1}`);
      }
    }

    if (showDinner && (!dinner.time || !dinner.description?.trim())) {
      return toast.error("Dinner time and description are required.");
    }

    if (showRules && !rules.description?.trim()) {
      return toast.error("Rules description is required.");
    }

    if (showAwards && !awardsTime) {
      return toast.error("Awards time is required.");
    }

    return true;
  };

  console.log("Selected Registered Time", schedule.registrationTime);

  const onSubmit = async (data) => {
    if (!validateDynamicFields(data)) return;
    setIsSubmitting(true);
    try {
      const finalPayload = {
        name: data.name,
        registerationFee: data.registerationFee,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate,
        parentTournament: tournamentId,
        imageURL: eventLogo,
        tournamentImageURL: tournamentLogo,
        scoringRule: selectedRule,
        eventDays: eventDays.map((day) => ({
          date: day.date,
          linesIn: day.linesIn,
          linesOut: day.linesOut,
          boatsBack: day.boatsBack,
          scaleOpen: day.scaleOpen,
        })),

        scheduleOfEvents: [
          {
            label: "Date",
            value: schedule.date,
            type: "date",
          },
          {
            label: "Registration and Bag Pick up Time",
            value: schedule.registrationTime,
            type: "input",
          },
          {
            label: "Captain’s Meeting",
            value: schedule.captainsMeetingTime,
            type: "input",
          },
          ...scheduleCustomFields.map(({ label, value, type }) => ({
            label,
            value,
            type: type === "editor" ? "editor" : "input",
          })),
        ],

        awardsCeremony: [
          {
            label: "Time",
            value: awardsTime,
            type: "input",
          },
          ...awardsCustomFields.map(({ label, value, type }) => ({
            label,
            value,
            type: type === "editor" ? "editor" : "input",
          })),
        ],

        dinnerCeremony: [
          {
            label: "Time",
            value: dinner.time,
            type: "input",
          },
          {
            label: "Description",
            value: dinner.description,
            type: "editor",
          },
          ...dinnerCustomFields.map(({ label, value, type }) => ({
            label,
            value,
            type: type === "editor" ? "editor" : "input",
          })),
        ],

        rules: [
          {
            label: "Description",
            value: rules.description,
            type: "editor",
          },
          ...rulesCustomFields.map(({ label, value, type }) => ({
            label,
            value,
            type: type === "editor" ? "editor" : "input",
          })),
        ],
        optionalFields: customSections.map((section) => ({
          title: section.title,
          fields: section.fields.map(({ label, value, type }) => ({
            label,
            value,
            type: type === "editor" ? "editor" : "input",
          })),
        })),
      };

      const res = await createTournamentEvent(finalPayload).unwrap();
      if (res?.success === true) {
        toast.success("Event created successfully!");
        reset();
        setTournamentLogo("");
        setEventLogo("");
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
        setCustomSections([]);
      }
    } catch (error) {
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

  const handleAddScheduleField = (field) => {
    setScheduleCustomFields((prev) => [...prev, field]);
    setShowFieldModal(false);
  };

  const handleRemoveScheduleField = () => {
    setSchedule({
      date: "",
      registrationTime: "",
      captainsMeetingTime: "",
    });
    setScheduleCustomFields([]);
    setShowSchedule(false);
  };
  const handleAddAwardsField = (field) => {
    setAwardsCustomFields((prev) => [...prev, field]);
    setShowAwardsModal(false);
  };

  const handleRemoveAwardsField = () => {
    setAwardsTime("");
    setAwardsCustomFields([]);
    setShowAwards(false);
  };

  // Dinner
  const handleAddDinnerField = (field) => {
    setDinnerCustomFields((prev) => [...prev, field]);
    setShowDinnerModal(false);
  };

  const handleRemoveDinnerField = () => {
    setDinner({ time: "", description: "" });
    setDinnerCustomFields([]);
    setShowDinner(false);
  };

  // Rules
  const handleAddRulesField = (field) => {
    setRulesCustomFields((prev) => [...prev, field]);
    setShowRulesModal(false);
  };

  const handleRemoveRulesField = () => {
    setRules({ description: "" });
    setRulesCustomFields([]);
    setShowRules(false);
  };

  const handleAddCustomSection = (newSection) => {
    setCustomSections((prev) => [...prev, newSection]);
    setShowCustomSectionModal(false);
  };

  const handleAddCustomField = (newField) => {
    setCustomSections((prevSections) =>
      prevSections.map((section) =>
        section.id === activeSectionId
          ? { ...section, fields: [...section.fields, newField] }
          : section
      )
    );
    setShowCustomFieldModal(false);
    setActiveSectionId(null);
  };
  const scoringData = allScore?.map((score) => ({
    label: score.ruleName,
    value: score._id,
  }));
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
          <Button
            onClick={handleSubmit(onSubmit)}
            startIcon={<FiPlus />}
            type="submit"
            text="Create Event"
          >
            {isSubmitting ? (
              <span
                className="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              ></span>
            ) : (
              <span>Create Event</span>
            )}
          </Button>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="event-box">
              <h5>Basic Information</h5>
              <InputField
                label="Event Name"
                placeholder="Write Event Name Here"
                extraProps={register("name")}
                required={true}
              />
              <InputField
                label="Event Fee (In USD)"
                placeholder="Write Event Fee Here"
                extraProps={register("registerationFee")}
                required={true}
              />

              <InputField label="Date" required={true}>
                <>
                  <input type="date" {...register("startDate")} />
                  <span>to</span>
                  <input type="date" {...register("endDate")} />
                </>
              </InputField>

              <InputWrapper marginBottom="0">
                <div className="d-flex flex-row align-items-center gap-2">
                  <label>Description</label>
                  <div style={{ color: "red" }}>*</div>
                </div>
                <CKEditor
                  editor={ClassicEditor}
                  data={watch("description") || " "}
                  config={{
                    placeholder: "Write description here...",
                    heading: {
                      options: [
                        {
                          model: "paragraph",
                          title: "Paragraph",
                          class: "ck-heading_paragraph",
                        },
                        {
                          model: "heading1",
                          view: "h1",
                          title: "Heading 1",
                          class: "ck-heading_heading1",
                        },
                        {
                          model: "heading2",
                          view: "h2",
                          title: "Heading 2",
                          class: "ck-heading_heading2",
                        },
                        {
                          model: "heading3",
                          view: "h3",
                          title: "Heading 3",
                          class: "ck-heading_heading3",
                        },
                        {
                          model: "heading4",
                          view: "h4",
                          title: "Heading 4",
                          class: "ck-heading_heading4",
                        },
                        {
                          model: "heading5",
                          view: "h5",
                          title: "Heading 5",
                          class: "ck-heading_heading5",
                        },
                        {
                          model: "heading6",
                          view: "h6",
                          title: "Heading 6",
                          class: "ck-heading_heading6",
                        },
                      ],
                    },
                    toolbar: [
                      "undo",
                      "redo",
                      "|",
                      "heading",
                      "|",
                      "bold",
                      "italic",
                      "|",
                      "link",
                      "|",
                      "bulletedList",
                      "numberedList",
                      "|",
                      "blockQuote",
                      "|",
                      "insertTable",
                      "|",
                      "outdent",
                      "indent",
                      "|",
                      "alignment",
                      "|",
                      "formatPainter",
                      "|",
                      "mediaEmbed",
                    ],
                    removePlugins: [
                      "Image",
                      "ImageCaption",
                      "ImageStyle",
                      "ImageToolbar",
                      "ImageUpload",
                      "ImageInsert",
                      "Base64UploadAdapter",
                      "CKFinderUploadAdapter",
                      "EasyImage",
                      "CKBox",
                      "CKFinder",
                    ],
                  }}
                  onReady={(editor) => {
                    editor.ui.view.editable.element.style.minHeight = "125px";
                  }}
                  onChange={(_, editor) => {
                    const html = editor.getData();
                    setValue("description", html);
                  }}
                />
              </InputWrapper>
            </div>
          </div>
          <div className="col-md-6">
            <ScheduleSection
              title="Upload Tournament Logo"
              notVisible
              required={true}
            >
              <FileUpload
                isMulti={false}
                onImageUploaded={(url) => setTournamentLogo(url)}
              />
            </ScheduleSection>
          </div>
          <div className="col-md-6">
            <ScheduleSection
              title="Upload Event Logo"
              notVisible
              required={true}
            >
              <FileUpload
                isMulti={false}
                onImageUploaded={(url) => setEventLogo(url)}
              />
            </ScheduleSection>
          </div>
        </div>
      </form>

      {/* Schedule of Events */}
      {showSchedule && (
        <div className="row">
          <div className="col-md-12">
            <ScheduleSection
              title="Schedule of Events"
              onAdd={() => setShowFieldModal(true)}
              onRemove={handleRemoveScheduleField}
            >
              <InputField label="Date" type="date" required={true}>
                <input
                  type="date"
                  value={schedule.date}
                  onChange={(e) => handleScheduleChange("date", e.target.value)}
                />
              </InputField>
              <TimeInput
                label="Registration and Bag Pick up Time"
                placeholder="6:00PM"
                required={true}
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
                required={true}
              />
              <Select
                label="Select Scoring Rule"
                options={scoringData}
                onChange={(option) => setSelectedRule(option.value)}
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
      )}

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
              required={true}
            />
          ))}
        </div>
      </div>

      {showAwards && (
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
            required={true}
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
      )}
      {showDinner && (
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
            required={true}
          />
          <InputWrapper marginBottom="0">
            <div className="d-flex flex-row align-items-center gap-2">
              <label>Description</label>
              <div style={{ color: "red" }}>*</div>
            </div>
            <CKEditor
              editor={ClassicEditor}
              data={dinner.description || ""}
              config={{
                placeholder: "Write Dinner Description Here",
                heading: {
                  options: [
                    {
                      model: "paragraph",
                      title: "Paragraph",
                      class: "ck-heading_paragraph",
                    },
                    {
                      model: "heading1",
                      view: "h1",
                      title: "Heading 1",
                      class: "ck-heading_heading1",
                    },
                    {
                      model: "heading2",
                      view: "h2",
                      title: "Heading 2",
                      class: "ck-heading_heading2",
                    },
                    {
                      model: "heading3",
                      view: "h3",
                      title: "Heading 3",
                      class: "ck-heading_heading3",
                    },
                    {
                      model: "heading4",
                      view: "h4",
                      title: "Heading 4",
                      class: "ck-heading_heading4",
                    },
                    {
                      model: "heading5",
                      view: "h5",
                      title: "Heading 5",
                      class: "ck-heading_heading5",
                    },
                    {
                      model: "heading6",
                      view: "h6",
                      title: "Heading 6",
                      class: "ck-heading_heading6",
                    },
                  ],
                },
                toolbar: [
                  "undo",
                  "redo",
                  "|",
                  "heading",
                  "|",
                  "bold",
                  "italic",
                  "|",
                  "link",
                  "|",
                  "bulletedList",
                  "numberedList",
                  "|",
                  "blockQuote",
                  "|",
                  "insertTable",
                  "|",
                  "outdent",
                  "indent",
                  "|",
                  "alignment",
                  "|",
                  "formatPainter",
                  "|",
                  "mediaEmbed",
                ],
                removePlugins: [
                  "Image",
                  "ImageCaption",
                  "ImageStyle",
                  "ImageToolbar",
                  "ImageUpload",
                  "ImageInsert",
                  "Base64UploadAdapter",
                  "CKFinderUploadAdapter",
                  "EasyImage",
                  "CKBox",
                  "CKFinder",
                ],
              }}
              onReady={(editor) => {
                editor.ui.view.editable.element.style.minHeight = "125px";
              }}
              onChange={(_, editor) =>
                handleDinnerChange("description", editor.getData())
              }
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
      )}
      {showRules && (
        // <ScheduleSection
        //   title="Rules"
        //   onAdd={() => setShowRulesModal(true)}
        //   onRemove={handleRemoveRulesField}
        // >
        //   <InputWrapper marginBottom="0">
        //     <div className="d-flex flex-row align-items-center gap-2">
        //       <label>Description</label>
        //       <div style={{ color: "red" }}>*</div>
        //     </div>
        //     <CKEditor
        //       editor={ClassicEditor}
        //       data={rules.description || ""}
        //       config={{
        //         placeholder: "Write Rules Here",
        //         heading: {
        //           options: [
        //             {
        //               model: "paragraph",
        //               title: "Paragraph",
        //               class: "ck-heading_paragraph",
        //             },
        //             {
        //               model: "heading1",
        //               view: "h1",
        //               title: "Heading 1",
        //               class: "ck-heading_heading1",
        //             },
        //             {
        //               model: "heading2",
        //               view: "h2",
        //               title: "Heading 2",
        //               class: "ck-heading_heading2",
        //             },
        //             {
        //               model: "heading3",
        //               view: "h3",
        //               title: "Heading 3",
        //               class: "ck-heading_heading3",
        //             },
        //             {
        //               model: "heading4",
        //               view: "h4",
        //               title: "Heading 4",
        //               class: "ck-heading_heading4",
        //             },
        //             {
        //               model: "heading5",
        //               view: "h5",
        //               title: "Heading 5",
        //               class: "ck-heading_heading5",
        //             },
        //             {
        //               model: "heading6",
        //               view: "h6",
        //               title: "Heading 6",
        //               class: "ck-heading_heading6",
        //             },
        //           ],
        //         },
        //         toolbar: [
        //           "undo",
        //           "redo",
        //           "|",
        //           "heading",
        //           "|",
        //           "bold",
        //           "italic",
        //           "|",
        //           "link",
        //           "|",
        //           "bulletedList",
        //           "numberedList",
        //           "|",
        //           "blockQuote",
        //           "|",
        //           "insertTable",
        //           "|",
        //           "outdent",
        //           "indent",
        //           "|",
        //           "alignment",
        //           "|",
        //           "formatPainter",
        //           "|",
        //           "mediaEmbed",
        //         ],
        //         removePlugins: [
        //           "Image",
        //           "ImageCaption",
        //           "ImageStyle",
        //           "ImageToolbar",
        //           "ImageUpload",
        //           "ImageInsert",
        //           "Base64UploadAdapter",
        //           "CKFinderUploadAdapter",
        //           "EasyImage",
        //           "CKBox",
        //           "CKFinder",
        //         ],
        //       }}
        //       onReady={(editor) => {
        //         editor.ui.view.editable.element.style.minHeight = "125px";
        //       }}
        //       onChange={(_, editor) =>
        //         handleRulesChange("description", editor.getData())
        //       }
        //     />
        //   </InputWrapper>
        //   <Button
        //     variant="outline"
        //     size="sm"
        //     className="my-2"
        //     onClick={() => {
        //       const exists = rulesCustomFields.some(
        //         (field) => field.label === "Add Calcutta"
        //       );
        //       if (!exists) {
        //         setRulesCustomFields((prev) => [
        //           ...prev,
        //           {
        //             label: "Add Calcutta",
        //             value: "",
        //             type: "editor",
        //           },
        //         ]);
        //       }
        //     }}
        //   >
        //     <FiPlus className="me-1" />
        //     Add Calcutta
        //   </Button>

        //   <DynamicFields
        //     fields={rulesCustomFields}
        //     onChange={setRulesCustomFields}
        //   />
        //   <Modal
        //     show={showRulesModal}
        //     handleClose={() => setShowRulesModal(false)}
        //     handleSave={() => {}}
        //     header
        //     footer={false}
        //     headerTitle="Add Rules Field"
        //   >
        //     <AddFieldModalContent onSave={handleAddRulesField} />
        //   </Modal>
        // </ScheduleSection>
        <ScheduleSection
          title="Rules"
          onAdd={() => setShowRulesModal(true)}
          onRemove={handleRemoveRulesField}
        >
          <InputWrapper marginBottom="0">
            <div className="d-flex flex-row align-items-center gap-2">
              <label>Description</label>
              <div style={{ color: "red" }}>*</div>
            </div>
            <CKEditor
              editor={ClassicEditor}
              data={rules.description || ""}
              config={
                {
                  /* CKEditor config */
                }
              }
              onReady={(editor) => {
                editor.ui.view.editable.element.style.minHeight = "125px";
              }}
              onChange={(_, editor) =>
                handleRulesChange("description", editor.getData())
              }
            />
          </InputWrapper>

          <Button
            variant="outline"
            size="sm"
            className="my-2"
            onClick={() => {
              const exists = rulesCustomFields.some(
                (field) => field.label === "Add Calcutta"
              );
              if (!exists) {
                setRulesCustomFields((prev) => [
                  ...prev,
                  {
                    label: "Calcutta",
                    value: "",
                    type: "editor",
                  },
                ]);
              }
            }}
          >
            <FiPlus className="me-1" />
            Add Calcutta
          </Button>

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
      )}
      {customSections.map((section) => (
        <ScheduleSection
          key={section.id}
          title={section.title}
          isCustom={true}
          onAdd={() => {
            setActiveSectionId(section.id);
            setShowCustomFieldModal(true);
          }}
          onRemove={() =>
            setCustomSections((prev) => prev.filter((s) => s.id !== section.id))
          }
        >
          {section.fields.map((field, idx) => (
            <div className="mb-3" key={idx}>
              {field.type === "editor" ? (
                <EditorWrapper>
                  <label>{field.label}</label>
                  <CKEditor
                    editor={ClassicEditor}
                    data={field.value || ""}
                    config={{
                      placeholder: `Write ${field.label} Here`,
                      heading: {
                        options: [
                          {
                            model: "paragraph",
                            title: "Paragraph",
                            class: "ck-heading_paragraph",
                          },
                          {
                            model: "heading1",
                            view: "h1",
                            title: "Heading 1",
                            class: "ck-heading_heading1",
                          },
                          {
                            model: "heading2",
                            view: "h2",
                            title: "Heading 2",
                            class: "ck-heading_heading2",
                          },
                          {
                            model: "heading3",
                            view: "h3",
                            title: "Heading 3",
                            class: "ck-heading_heading3",
                          },
                          {
                            model: "heading4",
                            view: "h4",
                            title: "Heading 4",
                            class: "ck-heading_heading4",
                          },
                          {
                            model: "heading5",
                            view: "h5",
                            title: "Heading 5",
                            class: "ck-heading_heading5",
                          },
                          {
                            model: "heading6",
                            view: "h6",
                            title: "Heading 6",
                            class: "ck-heading_heading6",
                          },
                        ],
                      },
                      toolbar: [
                        "undo",
                        "redo",
                        "|",
                        "heading",
                        "|",
                        "bold",
                        "italic",
                        "|",
                        "link",
                        "|",
                        "bulletedList",
                        "numberedList",
                        "|",
                        "blockQuote",
                        "|",
                        "insertTable",
                        "|",
                        "outdent",
                        "indent",
                        "|",
                        "alignment",
                        "|",
                        "formatPainter",
                        "|",
                        "mediaEmbed",
                      ],
                      removePlugins: [
                        "Image",
                        "ImageCaption",
                        "ImageStyle",
                        "ImageToolbar",
                        "ImageUpload",
                        "ImageInsert",
                        "Base64UploadAdapter",
                        "CKFinderUploadAdapter",
                        "EasyImage",
                        "CKBox",
                        "CKFinder",
                      ],
                    }}
                    onReady={(editor) => {
                      editor.ui.view.editable.element.style.minHeight = "125px";
                    }}
                    onChange={(_, editor) => {
                      const updatedSections = [...customSections];
                      const targetSection = updatedSections.find(
                        (s) => s.id === section.id
                      );
                      targetSection.fields[idx].value = editor.getData();
                      setCustomSections(updatedSections);
                    }}
                  />
                </EditorWrapper>
              ) : (
                <InputField
                  label={field.label}
                  placeholder={`Write ${field.label} Here`}
                  required={true}
                  extraProps={{
                    value: field.value,
                    onChange: (e) => {
                      const updatedSections = [...customSections];
                      const targetSection = updatedSections.find(
                        (s) => s.id === section.id
                      );
                      targetSection.fields[idx].value = e.target.value;
                      setCustomSections(updatedSections);
                    },
                  }}
                />
              )}
            </div>
          ))}
        </ScheduleSection>
      ))}
      <Modal
        show={showCustomFieldModal}
        handleClose={() => {
          setShowCustomFieldModal(false);
          setActiveSectionId(null);
        }}
        onSave={(newField) => {
          setCustomSections((prev) =>
            prev.map((section) =>
              section.id === activeSectionId
                ? { ...section, fields: [...section.fields, newField] }
                : section
            )
          );
          setShowCustomFieldModal(false);
          setActiveSectionId(null);
        }}
        header
        footer={false}
        headerTitle="Add Custom Field"
      >
        <AddFieldModalContent onSave={handleAddCustomField} />
      </Modal>

      <Modal
        show={showCustomSectionModal}
        handleClose={() => setShowCustomSectionModal(false)}
        handleSave={() => {}}
        header
        footer={false}
        headerTitle="Create New Section"
      >
        <AddCustomSectionModal onSave={handleAddCustomSection} />
      </Modal>

      {/* Divider */}
      <div className=" d-flex flex-row justify-content-between px-4  my-4">
        <button
          className="btn btn-outline-primary load-more-btnn  d-flex align-items-center gap-2"
          onClick={() => setShowCustomSectionModal(true)}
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
            <span>
              <FiPlus />
              Add Section
            </span>
          )}
        </button>
        <button
          className="btn btn-outline-primary load-more-btnn  d-flex align-items-center gap-2"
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
            <span>Add Event</span>
          )}
        </button>
      </div>
    </AddEventWrapper>
  );
};

export default Index;
