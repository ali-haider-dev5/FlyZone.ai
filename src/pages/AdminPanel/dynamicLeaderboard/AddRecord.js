import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import Modal from "../../../components/Modal";
import Select from "../../../components/Select";
import { useCreateScoringMutation } from "../../../features/scoring/api";
import { v4 as uuidv4 } from "uuid";
import { InputField } from "../../../components/InputField";

const AddFishScoringModal = ({ show, record, onClose, onSave }) => {
  const [loading, setLoading] = useState(false);
  const [createScore] = useCreateScoringMutation();

  const fishOptions =
    record?.eventId?.scoringRule?.fishRules?.map((f) => ({
      label: f.fishName,
      value: f.fishName,
    })) || [];
  const defaultFishType = fishOptions[0]?.value || "N/A";

  const [fishType, setFishType] = useState(defaultFishType);
  const selectedFishRule =
    record?.eventId?.scoringRule?.fishRules?.find(
      (r) => r.fishName === fishType
    ) || {};
  const hasWeight = Boolean(selectedFishRule.weight);
  const hasLength = Boolean(selectedFishRule.length);

  const [formData, setFormData] = useState({
    fish_type: defaultFishType,
    day_number: "",
    useWeight: hasWeight,
    useLength: hasLength,
    minWeight: null,
    maxWeight: null,
    minLength: null,
    maxLength: null,
  });

  useEffect(() => {
    setFormData((f) => ({
      ...f,
      useWeight: hasWeight,
      useLength: hasLength,
      ...(hasWeight
        ? { minLength: null, maxLength: null }
        : { minWeight: null, maxWeight: null }),
    }));
  }, [hasWeight, hasLength]);

  const dayOptions =
    record?.eventId?.eventDays?.map((day, index) => ({
      label: `Day ${index + 1}`,
      value: index + 1,
    })) || [];

  const handleSelectChange = (selected, name) => {
    if (name === "fish_type") {
      setFishType(selected.value);
    } else {
      setFormData((f) => ({ ...f, [name]: selected.value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const scoreId = uuidv4();
      const points = selectedFishRule?.points || 0;
      const payload = {
        eventId: record?.eventId?._id,
        captainId: record?.userId?._id,
        score: {
          scoreId,
          fishType: formData.fish_type,
          Day: formData.day_number,
          point: points,
          eventName: record?.eventId?.name,
          captainName: record?.userId?.firstName,
          boatName: record?.userId?.boatName,
        },
      };

      if (
        record?.eventId?.scoringRule?.scoringType === "fish_measurement_based"
      ) {
        payload.score.useWeight = formData.useWeight;
        payload.score.useLength = formData.useLength;

        if (formData.useWeight) {
          payload.score.weight = {
            min: formData.minWeight || null,
            max: formData.maxWeight || null,
          };
        }

        if (formData.useLength) {
          payload.score.length = {
            min: formData.minLength || null,
            max: formData.maxLength || null,
          };
        }
      }

      const response = await createScore(payload);
      if (response?.data?.success) {
        toast.success("Score submitted successfully");
        onSave();
        onClose();
      } else {
        toast.error("Failed to submit score");
      }
    } catch (error) {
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
        <h4 className="textHeading">Add Fish Types</h4>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label>Rule Name</label>
            <input
              type="text"
              value={record?.eventId?.scoringRule?.ruleName || ""}
              className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
              disabled
            />
          </div>
          <div className="form-group mb-4">
            <label>Scoring Type</label>
            <input
              type="text"
              value={record?.eventId?.scoringRule?.scoringType || ""}
              className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
              disabled
            />
          </div>
          <div className="form-group mb-4">
            <label>Captain Name</label>
            <input
              type="text"
              value={record?.userId?.firstName || ""}
              className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
              disabled
            />
          </div>
          <div className="form-group mb-4">
            <label>Day</label>
            <Select
              options={dayOptions}
              value={dayOptions.find(
                (opt) => opt.value === formData.day_number
              )}
              onChange={(selected) =>
                handleSelectChange(selected, "day_number")
              }
              placeholder="Select Day"
            />
          </div>
          <div className="form-group mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Fish Type
            </label>
            <Select
              options={fishOptions}
              value={fishOptions.find(
                (opt) => opt.value === formData.fish_type
              )}
              onChange={(selected) => handleSelectChange(selected, "fish_type")}
              placeholder="Select Fish Type"
            />

            {record?.eventId?.scoringRule?.scoringType ===
              "fish_measurement_based" && (
              <>
                {hasWeight && (
                  <div className="my-4">
                    <label className="block font-medium mb-2">
                      Weight Range
                    </label>
                    <InputField
                      label="Min Weight"
                      type="number"
                      extraProps={{
                        value: formData.minWeight || "",
                        onChange: (e) =>
                          setFormData((f) => ({
                            ...f,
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
                          setFormData((f) => ({
                            ...f,
                            maxWeight: Number(e.target.value),
                          })),
                      }}
                    />
                  </div>
                )}

                {hasLength && (
                  <div className="my-4">
                    <label className="block font-medium mb-2">
                      Length Range
                    </label>
                    <InputField
                      label="Min Length"
                      type="number"
                      extraProps={{
                        value: formData.minLength || "",
                        onChange: (e) =>
                          setFormData((f) => ({
                            ...f,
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
                          setFormData((f) => ({
                            ...f,
                            maxLength: Number(e.target.value),
                          })),
                      }}
                    />
                  </div>
                )}
              </>
            )}

            {formData.fish_type !== "N/A" && (
              <p className="text-sm text-gray-600 mt-2">
                {selectedFishRule?.points} points for selected fish
              </p>
            )}
          </div>
          <div className="flex justify-center mt-6">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (
                <div className="spinner-border spinner-border-sm text-primary"></div>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer />
    </Modal>
  );
};

export default AddFishScoringModal;
