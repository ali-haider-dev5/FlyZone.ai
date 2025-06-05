import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import Modal from "../../../components/Modal";
import Select from "../../../components/Select";
import { useUpdateScoringMutation } from "../../../features/scoring/api";

const EditFishScoringModal = ({ show, record, onClose, onSave }) => {
  const [loading, setLoading] = useState(false);
  const [updateScore] = useUpdateScoringMutation();
  const [formData, setFormData] = useState({
    fish_type: "",
    day_number: "",
  });

  // Fish and Day dropdown options
  const fishOptions =
    record?.eventId?.scoringRule?.fishRules?.map((fish) => ({
      label: fish.fishName,
      value: fish.fishName,
    })) || [];

  const dayOptions =
    record?.eventId?.eventDays?.map((day, index) => ({
      label: `Day ${index + 1}`,
      value: index + 1,
    })) || [];

  // Pre-fill form when modal opens
  useEffect(() => {
    if (record) {
      setFormData({
        fish_type: record?.fishType || "",
        day_number: record?.Day || "",
      });
    }
  }, [record]);

  const handleSelectChange = (selected, name) => {
    setFormData((prev) => ({
      ...prev,
      [name]: selected.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const selectedFishRule = record?.eventId?.scoringRule?.fishRules?.find(
        (rule) => rule.fishName === formData.fish_type
      );
      const points = selectedFishRule?.points || 0;

      const payload = {
        eventId: record?.eventId?._id,
        captainId: record?.userId?._id,
        score: {
          scoreId: record?.scoreId, // Use existing score ID
          fishType: formData.fish_type,
          Day: formData.day_number,
          point: points,
          eventName: record?.eventId?.name,
          captainName: record?.userId?.firstName,
          boatName: record?.userId?.boatName,
        },
      };

      const response = await updateScore(payload);
      if (response?.data?.success) {
        toast.success("Score updated successfully");
        onSave();
        onClose();
      } else {
        toast.error("Failed to update score");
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
        <h4 className="textHeading">Edit Fish Score</h4>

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
              value={dayOptions.find((opt) => opt.value === formData.day_number)}
              onChange={(selected) => handleSelectChange(selected, "day_number")}
              placeholder="Select Day"
            />
          </div>

          <div className="form-group mb-4">
            <label>Fish Type</label>
            <Select
              options={fishOptions}
              value={fishOptions.find((opt) => opt.value === formData.fish_type)}
              onChange={(selected) => handleSelectChange(selected, "fish_type")}
              placeholder="Select Fish Type"
            />
            {formData.fish_type && (
              <p className="text-sm text-gray-600 mt-2">
                {
                  record?.eventId?.scoringRule?.fishRules?.find(
                    (rule) => rule.fishName === formData.fish_type
                  )?.points
                }{" "}
                points for selected fish
              </p>
            )}
          </div>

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

export default EditFishScoringModal;
