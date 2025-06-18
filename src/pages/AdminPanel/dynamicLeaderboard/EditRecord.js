import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import Modal from "../../../components/Modal";
import Select from "../../../components/Select";
import { useUpdateScoringMutation } from "../../../features/scoring/api";
import { InputField } from "../../../components/InputField";

const EditFishScoringModal = ({
  show,
  fishDetail,
  record,
  onClose,
  id,
  onSave,
}) => {
  const [loading, setLoading] = useState(false);
  const [updateScore] = useUpdateScoringMutation();

  const scoreRule = record?.eventId?.scoringRule;
  const fishRules = scoreRule?.fishRules || [];
  const fishOptions = fishRules.map(({ fishName }) => ({
    label: fishName,
    value: fishName,
  }));
  const dayOptions =
    record?.eventId?.eventDays?.map((_, i) => ({
      label: `Day ${i + 1}`,
      value: i + 1,
    })) || [];
  const defaultFishType = fishOptions[0]?.value || "N/A";

  const [formData, setFormData] = useState({
    fish_type: defaultFishType,
    day_number: "",
    // useWeight: false,
    // useLength: false,
    // minWeight: null,
    // maxWeight: null,
    // minLength: null,
    // maxLength: null,
  });

  const selectedFishRule =
    fishRules.find((f) => f.fishName === formData.fish_type) || {};

  useEffect(() => {
    if (show && fishDetail) {
      setFormData({
        fish_type: fishDetail.fishType || defaultFishType,
        day_number: fishDetail.Day ?? "",
        // useWeight: Boolean(fishDetail.useWeight),
        // useLength: Boolean(fishDetail.useLength),
        // minWeight: fishDetail.weight?.min ?? null,
        // maxWeight: fishDetail.weight?.max ?? null,
        // minLength: fishDetail.length?.min ?? null,
        // maxLength: fishDetail.length?.max ?? null,
      });
    }
  }, [show, fishDetail, defaultFishType]);

  const handleSelectChange = (selected, field) => {
    setFormData((prev) => ({ ...prev, [field]: selected.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const points = selectedFishRule.points || 0;
      const payload = {
        eventId: record?.eventId?._id,
        captainId: record?.userId?._id,
        score: {
          scoreId: fishDetail?.scoreId,
          fishType: formData.fish_type,
          Day: formData.day_number,
          point: points,
          eventName: record?.eventId?.name,
          captainName: record?.userId?.firstName,
          boatName: record?.userId?.boatName,
          useWeight: formData.useWeight,
          useLength: formData.useLength,
        },
      };

      // if (formData.useWeight)
      //   payload.score.weight = {
      //     min: formData.minWeight,
      //     max: formData.maxWeight,
      //   };
      // if (formData.useLength)
      //   payload.score.length = {
      //     min: formData.minLength,
      //     max: formData.maxLength,
      //   };

      const response = await updateScore({ id, payload });
      if (response?.data?.success) {
        toast.success("Score updated successfully");
        onSave();
        onClose();
      } else toast.error("Failed to update score");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <Modal centered show>
      <div className="py-5">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h4 className="textHeading">Edit Fish Score</h4>
        <form onSubmit={handleSubmit}>
          <InputField label="Rule Name" value={scoreRule?.ruleName} />
          <InputField label="Scoring Type" value={scoreRule?.scoringType} />
          <InputField label="Captain Name" value={record?.userId?.firstName} />

          <div className="form-group mb-4">
            <label>Day</label>
            <Select
              options={dayOptions}
              value={dayOptions.find(
                (d) => d.value === Number(formData.day_number)
              )}
              onChange={(sel) => handleSelectChange(sel, "day_number")}
              placeholder="Select Day"
            />
          </div>

          <div className="form-group mb-4">
            <label>Fish Type</label>
            <Select
              options={fishOptions}
              value={fishOptions.find((f) => f.value === formData.fish_type)}
              onChange={(sel) => handleSelectChange(sel, "fish_type")}
              placeholder="Select Fish Type"
            />
          </div>

          {/* {scoreRule?.scoringType === "fish_measurement_based" && (
            <>
              {formData.useWeight && (
                <div className="my-4">
                  <label className="form-group block font-medium mb-2">
                    Weight Range
                  </label>
                  <InputField
                    label="Min Weight"
                    type="number"
                    extraProps={{
                      value: formData.minWeight || "",
                      onChange: (e) =>
                        setFormData((prev) => ({
                          ...prev,
                          minWeight: Number(e.target.value),
                        })),
                    }}
                  />
                  <InputField
                    label="Max Weight"
                    type="number"
                    extraProps={{
                      value: formData.maxWeight || "",
                      onChange: (e) =>
                        setFormData((prev) => ({
                          ...prev,
                          maxWeight: Number(e.target.value),
                        })),
                    }}
                  />
                </div>
              )}

              {formData.useLength && (
                <div className="my-4">
                  <label className="form-group block font-medium mb-2">
                    Length Range
                  </label>
                  <InputField
                    label="Min Length"
                    type="number"
                    extraProps={{
                      value: formData.minLength || "",
                      onChange: (e) =>
                        setFormData((prev) => ({
                          ...prev,
                          minLength: Number(e.target.value),
                        })),
                    }}
                  />
                  <InputField
                    label="Max Length"
                    type="number"
                    extraProps={{
                      value: formData.maxLength || "",
                      onChange: (e) =>
                        setFormData((prev) => ({
                          ...prev,
                          maxLength: Number(e.target.value),
                        })),
                    }}
                  />
                </div>
              )}
            </>
          )} */}

          {formData.fish_type && (
            <p className="text-sm text-gray-600 mt-2">
              {selectedFishRule.points || 0} points for selected fish
            </p>
          )}

          <div className="flex justify-center mt-6">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Updating..." : "Update Score"}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer />
    </Modal>
  );
};

// const InputField = ({ label, value, type = "text", extraProps = {} }) => (
//   <div className="form-group mb-4">
//     <label>{label}</label>
//     <input
//       type={type}
//       value={value || ""}
//       className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
//       disabled={type === "text"}
//       {...extraProps}
//     />
//   </div>
// );

export default EditFishScoringModal;
