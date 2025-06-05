import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import Modal from "../../../components/Modal";
import Select from "../../../components/Select";
import { useUpdateScoringMutation } from "../../../features/scoring/api";

const EditFishScoringModal = ({ show, fishDetail, record, onClose, id, onSave }) => {
  const [formData, setFormData] = useState({ fish_type: "", day_number: "" });
  const [loading, setLoading] = useState(false);
  const [updateScore] = useUpdateScoringMutation();

  const scoreRule = record?.eventId?.scoringRule;
  const fishRules = scoreRule?.fishRules || [];

  const fishOptions = fishRules.map(({ fishName }) => ({
    label: fishName,
    value: fishName,
  }));

  const dayOptions = record?.eventId?.eventDays?.map((_, index) => ({
    label: `Day ${index + 1}`,
    value: index + 1,
  })) || [];

  useEffect(() => {
    if (fishDetail) {
      setFormData({
        fish_type: fishDetail?.fishType || "",
        day_number: fishDetail?.Day || "",
      });
    }
  }, [fishDetail]);

  const handleSelectChange = (selected, field) => {
    setFormData((prev) => ({ ...prev, [field]: selected.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const selectedFish = fishRules.find(f => f.fishName === formData.fish_type);
      const points = selectedFish?.points || 0;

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
        },
      };

      const response = await updateScore({ id, payload });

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
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h4 className="textHeading">Edit Fish Score</h4>

        <form onSubmit={handleSubmit}>
          <InputField label="Rule Name" value={scoreRule?.ruleName} />
          <InputField label="Scoring Type" value={scoreRule?.scoringType} />
          <InputField label="Captain Name" value={record?.userId?.firstName} />

          <div className="form-group mb-4">
            <label>Day</label>
            <Select
              options={dayOptions}
              value={dayOptions.find((d) => d.value === Number(formData.day_number))}
              onChange={(selected) => handleSelectChange(selected, "day_number")}
              placeholder="Select Day"
            />
          </div>

          <div className="form-group mb-4">
            <label>Fish Type</label>
            <Select
              options={fishOptions}
              value={fishOptions.find((f) => f.value === formData.fish_type)}
              onChange={(selected) => handleSelectChange(selected, "fish_type")}
              placeholder="Select Fish Type"
            />
            {formData.fish_type && (
              <p className="text-sm text-gray-600 mt-2">
                {fishRules.find(f => f.fishName === formData.fish_type)?.points || 0} points for selected fish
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

const InputField = ({ label, value }) => (
  <div className="form-group mb-4">
    <label>{label}</label>
    <input
      type="text"
      value={value || ""}
      className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
      disabled
    />
  </div>
);

export default EditFishScoringModal;
