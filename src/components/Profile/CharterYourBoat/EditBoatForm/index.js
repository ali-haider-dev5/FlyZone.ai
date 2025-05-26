import React, { useState } from "react";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";
import { FileUpload } from "../../../FileUpload/index";
import { useForm } from "react-hook-form";
import { FiPlus } from "react-icons/fi";
import Select from "../../../Select";
import { useSelector, useDispatch } from "react-redux";
import { selectUser } from "../../../../features/user/userSlice";
import { ToastContainer, toast } from "react-toastify";
import {
  useGetEventByCatgoryQuery,
  useUpdateBoatMutation,
} from "../../../../features/charterYourBoat/api";
import { setCharterBoats } from "../../../../features/charterYourBoat/charterYourBoatSlice";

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

function EditBoatForm({ eventInfo , handleBack }) {
  const { user } = useSelector(selectUser);
  const {
    data: eventData,
    error: eventError,
    isLoading: eventLoading,
  } = useGetEventByCatgoryQuery(user?.id);
  const [updateBoat] = useUpdateBoatMutation();
  const { register, handleSubmit, setValue, reset, watch } = useForm({
    defaultValues: {
      boatName: eventInfo?.boatName || "",
      boatCategory: eventInfo?.boatCategory || "",
      capacity: eventInfo?.capacity || "",
      boatLength: eventInfo?.boatLength || "",
      yearBuilt: eventInfo?.yearBuilt || "",
      boatManufacturer: eventInfo?.boatManufacturer || "",
      engineModel: eventInfo?.engineModel || "",
      poweredBy: eventInfo?.poweredBy || "",
      maxCruisingSpeed: eventInfo?.maxCruisingSpeed || "",
      fishTypes: eventInfo?.fishTypes || [],
      fishingTechniques: eventInfo?.fishingTechniques || [],
      amenities: eventInfo?.amenities || [],
      comments: eventInfo?.comments || "",
    },
  });

  const dispatch = useDispatch();
  const [selectedOption, setSelectedOption] = useState(() => {
    const firstEvent = eventData?.events?.[0];
    return firstEvent
      ? {
          value: firstEvent.id,
          label: firstEvent.name,
        }
      : null;
  });

  const [imageUrl, setImageUrl] = useState(eventInfo?.images || []);
  const userOptions = eventData?.events.map((data) => ({
    value: data.eventId,
    label: data.name,
  }));

  const handleImageUpload = (uploaded) => {
    if (Array.isArray(uploaded)) {
      setImageUrl(uploaded);
    } else {
      setImageUrl([uploaded]);
    }
  };

  const onSubmit = async (data) => {
    const eventIds = selectedOption ? [selectedOption.value] : [];

    try {
      const payload = {
        ...data,
        images: imageUrl,
        events: eventIds,
        userId: user?.id,
      };
      const response = await updateBoat({
        data: payload,
        id: eventInfo?.id,
      });
      const data1 = response?.data;
      dispatch(setCharterBoats(data1?.boatListing));
      if (data1.success) {
        toast.success(" Charter Boat Updated");
      }
        handleBack()

    } catch (err) {
      toast.error("Upload failed: " + err.message);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col-md-6">
            <div className="p-4">
              <h5>Basic Information</h5>
              <div className="row">
                <div className="col-md-6">
                  <InputField
                    label="Boat Name"
                    placeholder="Write Boat Name"
                    extraProps={register("boatName")}
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                    label="Boat Category"
                    placeholder="Sportfishing Boats"
                    extraProps={register("boatCategory")}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <InputField
                    label="Capacity"
                    placeholder="8 Persons"
                    extraProps={register("capacity")}
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                  type="number"
                    label="Boat Length"
                    placeholder="32 ft"
                    extraProps={register("boatLength")}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <InputField
                    label="Year Built"
                      type="number"
                    placeholder="2022"
                    extraProps={register("yearBuilt")}
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                    label="Boat Manufacturer"
                    placeholder="Arabian Craft"
                    extraProps={register("boatManufacturer")}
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
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                    label="Powered By"
                    placeholder="2 X 150Hp"
                    extraProps={register("poweredBy")}
                  />
                </div>
              </div>
              <InputField
                label="Max Cruising Speed"
                placeholder="60 kmh"
                extraProps={register("maxCruisingSpeed")}
              />
            </div>
          </div>

          <div className="col-md-6 bg-white">
            <ScheduleSection title="Upload Photo" notVisible>
              <FileUpload
                isMulti={true}
                onImageUploaded={handleImageUpload}
                defaultImages={imageUrl}
              />
            </ScheduleSection>
          </div>
        </div>

        {/* <div className="row p-4 pt-0">
          <div className="col-md-12">
            <h5>Available For</h5>
            <Select
              isMulti={false}
              options={userOptions}
              value={selectedOption}
              onChange={setSelectedOption}
              placeholder="Choose events"
              disableWidth={true}
            />
          </div>
        </div> */}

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
                  <div className="form-check">
                    <input
                      type="checkbox"
                      id={`fish-${index}`}
                      value={fish}
                      {...register("fishTypes")}
                      className="form-check-input"
                      defaultChecked={eventInfo?.fishTypes?.includes(fish)}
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
              ].map((technique, index) => (
                <div className="col-md-3" key={index}>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      id={`technique-${index}`}
                      value={technique}
                      {...register("fishingTechniques")}
                      className="form-check-input"
                      defaultChecked={eventInfo?.fishingTechniques?.includes(
                        technique
                      )}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`technique-${index}`}
                    >
                      {technique}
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
              ].map((amenity, index) => (
                <div className="col-md-3" key={index}>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      id={`amenity-${index}`}
                      value={amenity}
                      {...register("amenities")}
                      className="form-check-input"
                      defaultChecked={eventInfo?.amenities?.includes(amenity)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`amenity-${index}`}
                    >
                      {amenity}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row p-4 pt-0">
          {/* <div className="col-md-12">
            <h5>Pricing</h5>
            <InputField
              placeholder="Enter Rental Price"
              extraProps={register("pricing")}
            />
          </div> */}
          <div className="col-md-12">
            <h5>Any Comments?</h5>
            <InputField
              placeholder="Write anything you want to say about this."
              extraProps={register("comments")}
            />
          </div>
        </div>

        <div className="see-boats justify-content-center">
          <button type="submit">Submit</button>
        </div>
      </form>

      <ToastContainer />
    </>
  );
}

export default EditBoatForm;
