import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "react-toastify";
import { useUpdateAvailabilityRequestMutation } from "../../../../features/AvailableRequest/api";
import { useGetAllTournamentEventForAdminMutation } from "../../../../features/tournaments/api";
import Select from "../../../Select";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";

const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
  error,
}) => (
  <InputWrapper>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input type={type} placeholder={placeholder} {...extraProps} />
    )}
    {error && <p className="text-danger small">{error}</p>}
  </InputWrapper>
);


function EditAvailableForm({ eventInfo, handleBack }) {
  const [updateAvailable, { isLoading: isUpdatingAvailable }] =
    useUpdateAvailabilityRequestMutation();
  const [getAllTournamentEvents, { data: eventData }] =
    useGetAllTournamentEventForAdminMutation();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      eventId: eventInfo?.event.id || null,
      price: eventInfo?.price || "",
    },
  });

  const watchedEventId = watch("eventId");

  useEffect(() => {
    if (eventInfo) {
      reset({
        eventId: eventInfo?.event.id || null,
        price: eventInfo?.price || "",
      });
    }
  }, [eventInfo, reset]);

  useEffect(() => {
    getAllTournamentEvents();
  }, [getAllTournamentEvents]);

  const userOptions =
    eventData?.tournaments?.map((eventItem) => ({
      value: eventItem.id,
      label: eventItem.name,
    })) || [];

  const onSubmit = async (formData) => {
    if (!formData.eventId) {
      toast.error("Please select an Event Name.");
      return;
    }
    if (formData.price === "" || formData.price === null || parseFloat(formData.price) < 0) {
      toast.error("Please enter a valid, non-negative Price.");
      return;
    }

    const payload = {
      eventId: formData.eventId,
      price: parseFloat(formData.price),
      boatId: eventInfo?.boatId, 
    };

    try {
      const response = await updateAvailable({
        data: payload,
        id: eventInfo?.id,
      }).unwrap();
      toast.success(
        response?.message || "Availability Updated Successfully!"
      );
      handleBack();
    } catch (err) {
      toast.error(
        err?.data?.message || err?.message || "Failed to update availability."
      );
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="border border-1 p-3 rounded-1 mb-3">
          <div className="mb-3">
            <label className="form-label">Event Name</label>
            <Controller
              name="eventId"
              control={control}
              rules={{ required: "Event is required" }}
              render={({ field }) => (
                <Select
                  options={userOptions}
                  value={userOptions.find(opt => opt.value === field.value) || null}
                  onChange={(option) => field.onChange(option ? option.value : null)}
                  placeholder="Choose Event..."
                  disableWidth={false}
                />
              )}
            />
            {errors.eventId && (
              <p className="text-danger small">{errors.eventId.message}</p>
            )}
          </div>
          <div className="mb-2">
            <InputField
                label="Price"
                type="number"
                placeholder="$0.00"
                extraProps={register("price", {
                    required: "Price is required",
                    valueAsNumber: true,
                    validate: value => (value !== undefined && value !== null && value >= 0) || "Price must be a non-negative number",
                })}
                error={errors.price?.message}
            />
          </div>
        </div>

        <div className="d-flex justify-content-center gap-3">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleBack}
            disabled={isUpdatingAvailable}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-available" 
            disabled={isUpdatingAvailable}
          >
            {isUpdatingAvailable ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </>
  );
}

export default EditAvailableForm;