import { useState } from "react";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";
import { FileUpload } from "../../../../components/FileUpload/index";
import { useForm } from "react-hook-form";
import { FiPlus } from "react-icons/fi";
import { Stepper } from "react-form-stepper";
import { IoMdArrowBack } from "react-icons/io";
import { useCreateBoatMutation } from "../../../../features/charterYourBoat/api";
import Select from "../../../../components/Select";
import { useSelector , useDispatch } from "react-redux";
import { selectUser } from "../../../../features/user/userSlice";
import { ToastContainer, toast } from "react-toastify";
import { setCharterBoats } from "../../../../features/charterYourBoat/charterYourBoatSlice";
import { getValidationSchema } from "../../../../utils/validationSchema";
import { yupResolver } from "@hookform/resolvers/yup";
const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
  error = null,
}) => (
  <InputWrapper>
    <label style={{ color: "inherit" }}>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        {...extraProps}
        style={{
          borderColor: error ? "red" : undefined,
          outlineColor: error ? "red" : undefined,
        }}
      />
    )}
    {error && <small style={{ color: "red", marginTop: 4 }}>{error}</small>}
  </InputWrapper>
);

const ScheduleSection = ({ title, children, notVisible }) => (
  <div className="event-box bg-white">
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

function BoatForm({ showBoatForm, eventInfo }) {
   const [formStep, setFormStep] = useState(0);
  const steps = ["Boat Information", "Fishing Info", "Pricing"];
  const [createBoat, { isLoading: isUploading }] = useCreateBoatMutation();
  const dispatch = useDispatch();
  const { user } = useSelector(selectUser);
  const schema = getValidationSchema("boatForm");
  const [selectedOption, setSelectedOption] = useState(null);
  const userOptions = eventInfo?.map((data) => ({
    value: data.id,
    label: data.name,
  })) || [];

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const [imageUrl, setImageUrl] = useState([]);
  const TOTAL_STEPS = 3

  const handleImageUpload = (uploaded) => {
    if (Array.isArray(uploaded)) {
      setImageUrl(uploaded);
    } else {
      setImageUrl([uploaded]);
    }
  };

const onSubmit = async (data) => {
  const eventIds = selectedOption ? [selectedOption.value] : [];
console.log(data);
  if (formStep === TOTAL_STEPS - 1 && (!imageUrl || imageUrl.length === 0)) {
    toast.error("Please upload at least one image.");
    return;
  }

  if (formStep < TOTAL_STEPS - 1) {
    nextStep();
  } else {
    try {
      const payload = {
        ...data,
        images: imageUrl,
        eventId: eventIds,
        userId: user?.id,
      };

      const response = await createBoat(payload);
      const data1 = response?.data;

      if (response) {
        dispatch(setCharterBoats(data1?.boatListing));
        toast.success("New Charter Boat Created");
        showBoatForm(false);
      } 
    } catch (err) {
      toast.error("Upload failed: " + err.message);
    }
  }
};


  const nextStep = () => {
    setFormStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    if (formStep === 0) {
      showBoatForm(false);
    } else {
      setFormStep((prevStep) => prevStep - 1);
    }
  };

  const stepFields = {
    0: [
      "boatName",
      "boatCategory",
      "capacity",
      "boatLength",
      "yearBuilt",
      "boatManufacturer",
      "engineModel",
      "poweredBy",
      "maxCruisingSpeed",
    ],
    1: ["selectedOption"],
    2: ["fishTypes", "fishingTechniques", "amenities"],
    3: ["pricing", "comments"],
  };

  const handleContinue = async () => {
    const valid = await trigger(stepFields[formStep]);
    if (valid) {
      setFormStep((prev) => prev + 1);
    }
  };


  return (
    <>
      <div onClick={handleBack} className="mx-3 mt-2">
        <IoMdArrowBack />
      </div>
      <Stepper activeStep={formStep}>
        {steps.map((label, index) => (
          <>
            <div
              key={index}
              className="d-flex flex-column align-items-center stepper-font-size"
            >
              <div
                className={`rounded-full w-8 h-8 flex items-center justify-center step-stepper text-white ${
                  index === formStep
                    ? "active_step"
                    : index < formStep
                    ? "complete_step"
                    : "in_active"
                }`}
              >
                {index + 1}
              </div>
              <span
                className={`mt-4 fw-bold step-label ${
                  index === formStep
                    ? "active_step_label"
                    : "complete_step_label"
                }`}
              >
                {label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`step-divider ${
                  index < formStep ? "divider-completed" : ""
                }`}
              />
            )}
          </>
        ))}
      </Stepper>
      <form onSubmit={handleSubmit(onSubmit)}>
        {formStep >= 0 && (
          <div className="row">
            <div className="col-md-6">
              <div className="p-3 pt-1">
                <h5 className="mb-3">Basic Information</h5>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Boat Name"
                      placeholder="Write Boat Name"
                      extraProps={register("boatName")}
                      error={errors.boatName?.message}
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Boat Category"
                      placeholder="Sportfishing Boats"
                      extraProps={register("boatCategory")}
                      error={errors.boatCategory?.message}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Capacity"
                      placeholder="8 Persons"
                      extraProps={register("capacity")}
                      error={errors.capacity?.message}
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Boat Length"
                      type="number"
                      placeholder="32"
                      extraProps={register("boatLength")}
                      error={errors.boatLength?.message}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      type="number"
                      label="Year Built"
                      placeholder="2022"
                      extraProps={register("yearBuilt")}
                      error={errors.yearBuilt?.message}
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Boat Manufacturer"
                      placeholder="Arabian Craft"
                      extraProps={register("boatManufacturer")}
                      error={errors.boatManufacturer?.message}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Engine Model"
                      placeholder="2022"
                      type="number"
                      extraProps={register("engineModel")}
                      error={errors.engineModel?.message}
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Powered By"
                      placeholder="2 X 150Hp"
                      extraProps={register("poweredBy")}
                      error={errors.poweredBy?.message}
                    />
                  </div>
                </div>
                <InputField
                  label="Max Cruising Speed"
                  placeholder="60"
                  type="number"
                  extraProps={register("maxCruisingSpeed")}
                  error={errors.maxCruisingSpeed?.message}
                />
              </div>
            </div>

            <div className="col-md-5 px-4">
             <label className="fw-semibold fs-5">Upload Photo</label>
             <FileUpload
                  isMulti={true}
                  onImageUploaded={handleImageUpload}
                />
              {/* <ScheduleSection
                title=""
                notVisible
                className=" bg-white"
              >
                 
              </ScheduleSection> */}
            </div>
          </div>
        )}
        {/* {formStep >= 1 && (
          <>
            <div className="row p-4 pt-0">
              <div className="col-md-12">
                <h5>Available For</h5>
                <Select3
                  isMulti={false}
                  options={userOptions}
                  value={selectedOption}
                  onChange={setSelectedOption}
                  placeholder="Choose events"
                  disableWidth={true}
                  className="z-3"
                />
              </div>
            </div>
          </>
        )} */}

        {formStep >= 1 && (
          <>
            <div className="row p-4 pt-0">
              <div className="col-md-12">
                <h5>What Kind Of Fishes Will You Do?</h5>
                <div className="row check-bg-color">
                  {[
                    "Inshore Fishing",
                    "Outshore Fishing",
                    "Reef Fishing",
                    "Wrack Fishing",
                  ].map((fish, index) => (
                    <div className="col-md-3" key={index}>
                      <div className="form-check  ">
                        <input
                          type="checkbox"
                          id={`fish-${index}`}
                          value={fish}
                          {...register("fishTypes")}
                          className="form-check-input"
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`fish-${index}`}
                        >
                          {fish}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-md-12 mt-4">
                <h5>Which Fishing techniques you can try?</h5>
                <div className="row check-bg-color">
                  {[
                    "Bottom Fishing",
                    "Trolling",
                    "Spinning",
                    "Jigging",
                    "Popping",
                    "Handline",
                    "Spearfishing",
                  ].map((fish, index) => (
                    <div className="col-md-3" key={index}>
                      <div className="form-check ">
                        <input
                          type="checkbox"
                          id={`fish-${index}`}
                          value={fish}
                          {...register("fishingTechniques")}
                          className="form-check-input"
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`fish-${index}`}
                        >
                          {fish}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-md-12 mt-4">
                <h5>Which amenities are available onboard?</h5>
                <div className="row check-bg-color">
                  {[
                    "Toilet",
                    "GPS",
                    "Fish Finder",
                    "Ice Box",
                    "Live Bait Well",
                    "Handline",
                    "Spearfishing",
                  ].map((fish, index) => (
                    <div className="col-md-3" key={index}>
                      <div className="form-check ">
                        <input
                          type="checkbox"
                          id={`fish-${index}`}
                          value={fish}
                          {...register("amenities")}
                          className="form-check-input"
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`fish-${index}`}
                        >
                          {fish}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
        {formStep >= 2 && (
          <>
            <div className="row p-4 pt-0">
              {/* <div className="col-md-12">
                <h5>Pricing</h5>
                <InputField
                  type="number"
                  placeholder="Enter Rental Price"
                  extraProps={register("pricing")}
                  error={errors.pricing?.message}
                />
              </div> */}
              <div className="col-md-12">
                <h5>Any Comments?</h5>
                <InputField
                  placeholder="Write anything you want to say about this."
                  extraProps={register("comments")}
                  error={errors.comments?.message}
                />
              </div>
            </div>
          </>
        )}
        <div className="see-boats justify-content-center">
          {formStep < TOTAL_STEPS - 1 && (
        <button
          type="button"
          onClick={handleContinue}
          disabled={isUploading}
        >
          Continue
        </button>
      )}
      {formStep === TOTAL_STEPS - 1 && (
        <button
          type="submit"
          disabled={isUploading}
        >
          {isUploading ? "Submitting..." : "Submit"}
        </button>
      )}
        </div>
      </form>
      <ToastContainer />
    </>
  );
}

export default BoatForm;
