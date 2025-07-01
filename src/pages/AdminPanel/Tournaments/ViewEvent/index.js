import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import Select from "../../../../components/Select/index";

import { LuClock8 } from "react-icons/lu";
import {
  useGetTournamentEventByIdMutation,
  useUpdateTournamentEventByIdMutation,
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
import { useParams } from "react-router-dom";
import { formatLocalTime } from "../../../../utils/helpers";

export const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
  disabled = false,
}) => (
  <InputWrapper>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        disabled={!disabled}
        {...extraProps}
      />
    )}
  </InputWrapper>
);

// const TimeInput = ({
//   label,
//   placeholder,
//   extraProps = {},
//   disabled = false,
// }) =>
//   (
//   <InputWrapper>
//     <label>{label}</label>
//     <span className="d-flex gap-3 align-items-center">
//       <input placeholder={placeholder} disabled={disabled} value={formatLocalTime(value)} {...extraProps} />
//       <span className="clock-icon">
//         <LuClock8 />
//       </span>
//     </span>
//   </InputWrapper>
// );

export const TimeInput = ({
  label,
  required = false,
  extraProps = {},
  disabled = false,
}) => {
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
          disabled={disabled}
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
  isEditing = false,
}) => (
  <div className="event-box">
    <h5>{title}</h5>
    {children}
    {isEditing && !notVisible && (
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
  isEditing,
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
        <InputField label="Day" type="date" placeholder="Pick a date">
          <input
            type="date"
            value={data.date}
            onChange={(e) => handleInputChange("date", e.target.value)}
            disabled={!isEditing}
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
            disabled={!isEditing}
          />
          <TimeInput
            label="Lines Out"
            placeholder="6:00PM"
            extraProps={{
              value: data.linesOut,
              onChange: (e) => handleInputChange("linesOut", e.target.value),
            }}
            disabled={!isEditing}
          />
        </div>
        <TimeInput
          label="All boats must be back"
          placeholder="6:00PM"
          extraProps={{
            value: data.boatsBack,
            onChange: (e) => handleInputChange("boatsBack", e.target.value),
          }}
          disabled={!isEditing}
        />
        <TimeInput
          label="Scale open"
          placeholder="5:30PM"
          extraProps={{
            value: data.scaleOpen,
            onChange: (e) => handleInputChange("scaleOpen", e.target.value),
          }}
          disabled={!isEditing}
        />
      </div>
    </div>
  );
};

const Index = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [GetTournamentEventById] = useGetTournamentEventByIdMutation();
  const [scheduleCustomFields, setScheduleCustomFields] = useState([]);
  const [showFieldModal, setShowFieldModal] = useState(false);
  const [awardsCustomFields, setAwardsCustomFields] = useState([]);
  const [showAwardsModal, setShowAwardsModal] = useState(false);
  const [dinnerCustomFields, setDinnerCustomFields] = useState([]);
  const [rulesCustomFields, setRulesCustomFields] = useState([]);
  const [selectedRule, setSelectedRule] = useState(null);
  const [fetchedRule, setFetchedRule] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDinnerModal, setShowDinnerModal] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [tournamentLogo, setTournamentLogo] = useState("");
  const [eventLogo, setEventLogo] = useState("");
  const [customSections, setCustomSections] = useState([]);
  const [showCustomSectionModal, setShowCustomSectionModal] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [showCustomFieldModal, setShowCustomFieldModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [tournamentData, setTournamentData] = useState(null);
  const [awardsTime, setAwardsTime] = useState("");
  const [showSchedule, setShowSchedule] = useState(true);
  const [showAwards, setShowAwards] = useState(true);
  const [showDinner, setShowDinner] = useState(true);
  const [showRules, setShowRules] = useState(true);
  const [updateEvent] = useUpdateTournamentEventByIdMutation();
  const [GetAllScore] = useGetAllScoreMutation();
  const [allScore, setAllScore] = useState([]);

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

  useEffect(() => {
    async function load() {
      try {
        const res = await GetTournamentEventById(id).unwrap();
        if (res.success) {
          const t = res.tournament;
          setTournamentData(t);

          reset({
            name: t.name,
            registerationFee: t.registerationFee,
            startDate: t.startDate.slice(0, 10),
            endDate: t.endDate.slice(0, 10),
            description: t.description,
          });

          setFetchedRule(t?.scoringRule);
          setTournamentLogo(t.tournamentImageURL);
          setEventLogo(t.imageURL);
          const raw = t.scheduleOfEvents.find((e) => e.label === "Date")?.value;
          const isoDate = raw ? new Date(raw).toISOString().slice(0, 10) : "";

          setSchedule({
            date: isoDate,
            registrationTime:
              t.scheduleOfEvents.find((e) =>
                e.label.includes("Registration and Bag Pick up Time")
              )?.value || "",
            captainsMeetingTime:
              t.scheduleOfEvents.find((e) => e.label.includes("Captain"))
                ?.value || "",
          });

          setScheduleCustomFields(
            t.scheduleOfEvents
              .filter(
                (e) =>
                  ![
                    "Date",
                    "Registration and Bag Pick up Time",
                    "Captain’s Meeting",
                  ].includes(e.label)
              )
              .map((e) => ({
                label: e.label,
                value: e.value,
                type: e.type,
              }))
          );

          setEventDays(
            t.eventDays.map((d, idx) => ({
              id: idx + 1,
              date: d.date.slice(0, 10),
              linesIn: d.linesIn,
              linesOut: d.linesOut,
              boatsBack: d.boatsBack,
              scaleOpen: d.scaleOpen,
            }))
          );

          setAwardsTime(
            t.awardsCeremony.find((a) => a.label === "Time")?.value || ""
          );
          setAwardsCustomFields(
            t.awardsCeremony
              .filter((d) => d.label !== "Time")
              .map((d) => ({
                label: d.label,
                value: d.value,
                type: d.inputType || "input",
              }))
          );

          const dinners = t.dinnerCeremony || [];
          const dinnerTime =
            dinners.find((d) => d.label === "Time")?.value || "";
          const dinnerDesc =
            dinners.find((d) => d.label === "Description")?.value || "";
          setDinner({ time: dinnerTime, description: dinnerDesc });

          setDinnerCustomFields(
            dinners
              .filter((d) => d.label !== "Time" && d.label !== "Description")
              .map((d) => ({
                label: d.label,
                value: d.value,
                type: d.inputType || "input",
              }))
          );

          const rulesArr = t.rules || [];
          const rulesDesc =
            rulesArr.find((r) => r.label === "Description")?.value || "";
          setRules({ description: rulesDesc });

          setRulesCustomFields(
            rulesArr
              .filter((r) => r.label !== "Description")
              .map((r) => ({
                label: r.label,
                value: r.value,
                type: r.type || "input",
              }))
          );

          setCustomSections(t.optionalFields || []);
        }
      } catch (err) {
        toast.error("Failed to load event");
      }
    }
    load();
  }, [id]);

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

  const onSubmit = async (data) => {
    if (!isEditing) return;
    setIsSubmitting(true);
    try {
      const payload = {
        ...(data.name && { name: data.name }),
        ...(data.registerationFee && {
          registerationFee: data.registerationFee,
        }),
        ...(selectedRule && { scoringRule: selectedRule }),
        ...(data.startDate && { startDate: data.startDate }),
        ...(data.endDate && { endDate: data.endDate }),
        ...(data.description && { description: data.description }),
        ...(eventLogo && { imageURL: eventLogo }),
        ...(tournamentLogo && { tournamentImageURL: tournamentLogo }),

        ...(schedule.date && {
          scheduleOfEvents: [
            { label: "Date", value: schedule.date, type: "input" },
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
            ...scheduleCustomFields.map((f) => ({
              label: f.label,
              value: f.value,
              type: f.type || "input",
            })),
          ],
        }),

        ...(eventDays.length > 0 && {
          eventDays: eventDays.map((d) => ({
            date: d.date,
            linesIn: d.linesIn,
            linesOut: d.linesOut,
            boatsBack: d.boatsBack,
            scaleOpen: d.scaleOpen,
          })),
        }),

        ...(awardsTime && {
          awardsCeremony: [
            { label: "Time", value: awardsTime, type: "input" },
            ...awardsCustomFields.map((f) => ({
              label: f.label,
              value: f.value,
              type: f.type || "input",
            })),
          ],
        }),

        ...(dinner.time || dinner.description || dinnerCustomFields.length > 0
          ? {
              dinnerCeremony: [
                ...(dinner.time
                  ? [{ label: "Time", value: dinner.time, type: "input" }]
                  : []),
                ...(dinner.description
                  ? [
                      {
                        label: "Description",
                        value: dinner.description,
                        type: "editor",
                      },
                    ]
                  : []),
                ...dinnerCustomFields.map((f) => ({
                  label: f.label,
                  value: f.value,
                  type: f.type || "input",
                })),
              ],
            }
          : {}),

        ...(rules.description || rulesCustomFields.length > 0
          ? {
              rules: [
                ...(rules.description
                  ? [
                      {
                        label: "Description",
                        value: rules.description,
                        type: "editor",
                      },
                    ]
                  : []),
                ...rulesCustomFields.map((f) => ({
                  label: f.label,
                  value: f.value,
                  type: f.type || "input",
                })),
              ],
            }
          : {}),

        ...(customSections.length > 0 && { optionalFields: customSections }),
      };

      await updateEvent({ id, ...payload }).unwrap();
      toast.success("Event updated successfully");
      setIsEditing(false);
    } catch (err) {
      toast.error("Update failed");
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

  const handleAddDinnerField = (field) => {
    setDinnerCustomFields((prev) => [...prev, field]);
    setShowDinnerModal(false);
  };

  const handleRemoveDinnerField = () => {
    setDinner({ time: "", description: "" });
    setDinnerCustomFields([]);
    setShowDinner(false);
  };

  const handleAddRulesField = (field) => {
    setRulesCustomFields((prev) => [
      ...prev,
      {
        ...field,
        inputType: "input",
      },
    ]);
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
            <IoMdArrowBack
              className="cursor-pointer"
              onClick={() => navigate(-1)}
            />
            {isEditing ? "Edit Event" : "View Event"}
          </h4>

          {tournamentData && !isEditing && (
            <Button
              text="Edit Event"
              onClick={() => setIsEditing(true)}
              startIcon={<FiPlus />}
            />
          )}

          {isEditing && (
            <Button
              text="Save Changes"
              type="submit"
              startIcon={<FiPlus />}
              disabled={isSubmitting}
            />
          )}
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="event-box">
              <h5>Basic Information</h5>
              <InputField
                label="Event Name"
                placeholder="Write Event Name Here"
                extraProps={register("name")}
                disabled={isEditing}
              />
              <InputField
                label="Registeration Fee"
                placeholder="Write Registeration Fee Here"
                extraProps={register("registerationFee")}
                disabled={isEditing}
              />

              <InputField label="Date">
                <>
                  <input
                    type="date"
                    {...register("startDate")}
                    disabled={!isEditing}
                  />
                  <span>to</span>
                  <input
                    type="date"
                    {...register("endDate")}
                    disabled={!isEditing}
                  />
                </>
              </InputField>

              <InputWrapper
                marginBottom="0"
                className={isEditing ? "edit-mode" : "view-mode"}
              >
                <label>Description</label>
                <CKEditor
                  editor={ClassicEditor}
                  data={watch("description") || " "}
                  config={{
                    placeholder: "Write description here...",
                    readOnly: !isEditing,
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
                    if (isEditing) {
                      setValue("description", editor.getData());
                    }
                  }}
                />
              </InputWrapper>
            </div>
          </div>
          <div className="col-md-6">
            <ScheduleSection title="Upload Tournament Logo" notVisible>
              {!isEditing && tournamentLogo ? (
                <div className="mb-3 ">
                  <img
                    src={tournamentLogo}
                    alt="Tournament Logo"
                    className="img-fluid"
                    style={{ height: 150 }}
                  />
                </div>
              ) : (
                <FileUpload
                  isMulti={false}
                  onImageUploaded={(url) => setTournamentLogo(url)}
                />
              )}
            </ScheduleSection>
          </div>

          <div className="col-md-6">
            <ScheduleSection title="Upload Event Logo" notVisible>
              {!isEditing && eventLogo ? (
                <div className="mb-3  ">
                  <img
                    src={eventLogo}
                    alt="Event Logo"
                    className="img-cover"
                    style={{ height: 150 }}
                  />
                </div>
              ) : (
                <FileUpload
                  isMulti={false}
                  onImageUploaded={(url) => setEventLogo(url)}
                />
              )}
            </ScheduleSection>
          </div>
        </div>
      </form>

      {showSchedule && (
        <div className="row">
          <div className="col-md-12">
            <ScheduleSection
              title="Schedule of Events"
              onAdd={() => setShowFieldModal(true)}
              onRemove={handleRemoveScheduleField}
              isEditing={isEditing}
            >
              <InputField label="Date" type="date">
                <input
                  type="date"
                  value={schedule.date}
                  onChange={(e) => handleScheduleChange("date", e.target.value)}
                  disabled={!isEditing}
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
                disabled={!isEditing}
              />
              <TimeInput
                label="Captain’s Meeting"
                placeholder="6:00PM"
                extraProps={{
                  value: schedule.captainsMeetingTime,
                  onChange: (e) =>
                    handleScheduleChange("captainsMeetingTime", e.target.value),
                }}
                disabled={!isEditing}
              />
              {!isEditing ? (
                <InputField label="Scoring Rule">
                  <input
                    type="text"
                    value={
                      scoringData.find(
                        (rule) => rule.value === fetchedRule?._id
                      )?.label || ""
                    }
                    disabled
                  />
                </InputField>
              ) : (
                <Select
                  label="Select Scoring Rule"
                  options={scoringData}
                  value={scoringData.find(
                    (rule) => rule.value === selectedRule
                  )}
                  onChange={(option) => setSelectedRule(option.value)}
                />
              )}

              <DynamicFields
                fields={scheduleCustomFields}
                onChange={setScheduleCustomFields}
                disabled={!isEditing}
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
              isEditing={isEditing}
            />
          ))}
        </div>
      </div>

      {showAwards && (
        <ScheduleSection
          title="Awards ceremony"
          onAdd={() => setShowAwardsModal(true)}
          onRemove={handleRemoveAwardsField}
          isEditing={isEditing}
        >
          <TimeInput
            label="Time"
            placeholder="6:00PM"
            extraProps={{
              value: awardsTime,
              onChange: (e) => setAwardsTime(e.target.value),
            }}
            disabled={!isEditing}
          />
          <DynamicFields
            fields={awardsCustomFields}
            onChange={setAwardsCustomFields}
            disabled={!isEditing}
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
          isEditing={isEditing}
        >
          <TimeInput
            label="Time"
            placeholder="6:00PM"
            extraProps={{
              value: dinner.time,
              onChange: (e) => handleDinnerChange("time", e.target.value),
            }}
            disabled={!isEditing}
          />
          <InputWrapper marginBottom="0">
            <label>Description</label>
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
            disabled={!isEditing}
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
        <ScheduleSection
          title="Rules"
          onAdd={() => setShowRulesModal(true)}
          onRemove={handleRemoveRulesField}
          isEditing={isEditing}
        >
          <InputWrapper marginBottom="0">
            <label>Description</label>
            <CKEditor
              editor={ClassicEditor}
              data={rules.description || ""}
              config={{
                placeholder: "Write Rules Here",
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
            disabled={!isEditing}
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
          onAdd={() => {
            setActiveSectionId(section.id);
            setShowCustomFieldModal(true);
          }}
          onRemove={() =>
            setCustomSections((prev) => prev.filter((s) => s.id !== section.id))
          }
          isEditing={isEditing}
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
                  extraProps={{
                    disabled: !isEditing,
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

      {isEditing && (
        <div className=" d-flex flex-row justify-content-between px-4  my-4">
          <button
            className="btn btn-outline-primary load-more-btnn d-flex align-items-center gap-2"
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
        </div>
      )}
    </AddEventWrapper>
  );
};

export default Index;
