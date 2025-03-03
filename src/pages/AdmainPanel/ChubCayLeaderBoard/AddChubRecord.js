import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AddChubCayRecordModal = ({
  show,
  day,
  tournamnetId,
  boatName,
  captainName,
  selectedRow,
  isEditMode,
  onClose,
  onSave,
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    tournament_id: tournamnetId,
    fish_type: "",
    hook_up_time: "",
    catch_up_time: "",
  });

  // Populate form when editing
  useEffect(() => {
    if (selectedRow) {
      setFormData({
        tournament_id: selectedRow.tournament_id,
        fishWeightId: isEditMode ? selectedRow.fish_weights_id : 0,
        fish_type: selectedRow.fish_type || "",
        hook_up_time: selectedRow.hook_up_time || "",
        catch_up_time: selectedRow.catch_up_time || "",
      });
    }
  }, [selectedRow, isEditMode]);


  const handleDateTimeChange = (e) => {
    const { name, value } = e.target;

    if (value) {
      // Convert to "YYYY-MM-DD HH:mm:ss" format
      const formattedDateTime = new Date(value).toISOString().slice(0, 19).replace("T", " ");
      setFormData((prev) => ({ ...prev, [name]: formattedDateTime }));
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = await localStorage.getItem("authToken");
    const requestFormData = new FormData();
    requestFormData.append("tournament_id", formData?.tournament_id);
    requestFormData.append("fish_type", formData.fish_type);
    requestFormData.append("hook_up_time", formData.hook_up_time);
    requestFormData.append("catch_up_time", formData.catch_up_time);
    requestFormData.append("day_number", day);

    try {
      let response;
      if (!isEditMode) {
        console.log(requestFormData);
        response = await axios.post(
          "https://flyzone.ai/flyzone_laravel/api/create-fish-weight",
          requestFormData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.status) {
          toast.success("Tournament record saved successfully");
          onSave();
          onClose()
          // onSave(response?.data?.data);

        }
      } else {
        requestFormData.append("id", selectedRow?.id);
        requestFormData.append("tournament_id", formData?.tournament_id);

        response = await axios.post(
          "https://flyzone.ai/flyzone_laravel/api/update-fish-weight",
          requestFormData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.status) toast.success("Tournament record updated successfully");
        onSave();
        onClose();

      }

      setFormData({ fish_type: "", hook_up_time: "", catch_up_time: "" });
    } catch (err) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-container2">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h4 className="textHeading">{isEditMode ? "Edit" : "Add"} Fish Types</h4>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label>Day</label>
            <input type="number" value={day} disabled />
          </div>

          <div className="form-group mb-4">
            <label>Boat Name</label>
            <input type="text" value={boatName || ""} disabled />
          </div>

          <div className="form-group mb-4">
            <label>Captain Name</label>
            <input type="text" value={captainName || ""} disabled />
          </div>

          <div className="form-group mb-4">
            <label className="block text-gray-700 font-medium mb-2">Fish Type</label>
            <select
              name="fish_type"
              value={formData.fish_type}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-lg  bg-white text-gray-700"
            >
              <option value="">Select Fish Type</option>
              <option value="Blue Marlin">Blue Marlin</option>
              <option value="White Marlin">White Marlin</option>
              <option value="Salt Marlin">Salt Marlin</option>
            </select>
          </div>


          <div className="form-group mb-4">
            <label>Hook Up Time</label>
            <input
              type="datetime-local"
              name="hook_up_time"
              value={formData.hook_up_time}
              onChange={handleDateTimeChange}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
            />
          </div>

          <div className="form-group mb-4">
            <label>Catch Up Time</label>
            <input
              type="datetime-local"
              name="catch_up_time"
              value={formData.catch_up_time}
              onChange={handleDateTimeChange}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
            />
          </div>


          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? <div className="loader"></div> : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddChubCayRecordModal;
