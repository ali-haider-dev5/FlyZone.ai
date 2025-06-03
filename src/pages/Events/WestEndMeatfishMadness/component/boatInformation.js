import React from "react";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";
import ModalInformation from "../../../../components/Modal";
const BoatInformation = ({ show, eventDetail,handleClose }) => {
  console.log(eventDetail,"eventDetail")
  const InputField = ({
    label,
    type = "text",
    placeholder,
    value,
    children,
    disabled,
    className = "",
    extraProps = {},
  }) => (
    <InputWrapper className={className}>
      <label>{label}</label>
      {children ? (
        <span className="d-flex gap-3 align-items-center">{children}</span>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value || ""}
          readOnly
          disabled={disabled}
          className={className}
          {...extraProps}
        />
      )}
    </InputWrapper>
  );
  return (
    <ModalInformation show={show} handleClose={handleClose}>
      <h1 className="mb-3 text-center">
        Basic <span className="color-change text-primary">Information</span>
      </h1>
      <div className="row mb-3 mx-0">
        <div className="col-lg-6">
          <div className="row g-3">
            {eventDetail?.event?.name && (
              <div className="col-md-12">
                <InputField
                  label="Event Name"
                  value={eventDetail.event.name}
                  disabled={!eventDetail.event.name}
                />
              </div>
            )}
            {eventDetail?.price && (
              <div className="col-md-12">
                <InputField
                  label="Price"
                  value={`$${eventDetail.price}`}
                  disabled={eventDetail.price}
                />
              </div>
            )}
            <div className="col-md-6">
              <InputField
                label="Boat Name"
                disabled={eventDetail?.boatName}
                value={eventDetail?.boatName || eventDetail?.boat?.boat}
              />
            </div>
            <div className="col-md-6">
              <InputField
                label="Boat ID"
                disabled={eventDetail?.boatId}
                value={eventDetail?.boatId}
              />
            </div>
            <div className="col-md-6">
              <InputField
                label="Category"
                disabled={eventDetail?.boatCategory}
                value={eventDetail?.boatCategory}
              />
            </div>
            <div className="col-md-6">
              <InputField
                label="Comments"
                disabled={eventDetail?.comments}
                value={eventDetail?.comments}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-6 mt-4 mt-lg-0">
          {eventDetail?.images[0] && (
            <div className="mb-3">
              <img
                src={eventDetail?.images[0]}
                alt="Main Boat"
                className="object-fit-cover w-100 h-100 rounded"
                style={{ maxHeight: "400px" }}
              />
            </div>
          )}
        </div>
      </div>
      {[
        {
          title: "What Kind of Fishes Will You Do?",
          list: eventDetail?.fishTypes,
        },
        {
          title: "Which Fishing Techniques you can try?",
          list: eventDetail?.fishingTechniques,
        },
        {
          title: "Which amenities are available onboard?",
          list: eventDetail?.amenities,
        },
      ].map(
        (section, idx) =>
          section.list?.length > 0 && (
            <div key={idx}>
              <h6>{section.title}</h6>
              <div className="board-bg-color">
                {section.list.map((item, i) => (
                  <div className="mb-1" key={i}>
                    <div className="d-flex gap-2 align-items-center p-0">
                      <div className="circle"></div>
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
      )}
    </ModalInformation>
  );
};

export default BoatInformation;
