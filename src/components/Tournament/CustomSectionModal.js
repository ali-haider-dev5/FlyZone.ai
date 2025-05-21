import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { InputField } from "../../pages/AdminPanel/Tournaments/AddEvent";

const AddCustomSectionModal = ({ onSave }) => {
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState([{ label: "", type: "input" }]);

  const handleFieldChange = (index, key, value) => {
    const updatedFields = [...fields];
    updatedFields[index][key] = value;
    setFields(updatedFields);
  };

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      id: Date.now(),
      title,
      fields,
    });
  };

  return (
    <div>
      <div className="mb-3">
        <InputField
          label="Section Title"
          placeholder="Enter section title"
          extraProps={{
            value: title,
            onChange: (e) => setTitle(e.target.value),
          }}
        />
      </div>

      {fields.map((field, index) => (
        <div className="border p-3 mb-3 rounded" key={index}>
          <InputField
            label={`Field Label ${index + 1}`}
            placeholder="Enter field label"
            extraProps={{
              value: field.label,
              onChange: (e) =>
                handleFieldChange(index, "label", e.target.value),
            }}
          />
          <InputField label="Select Field Type">
            <select
              className="form-control"
              value={field.type}
              onChange={(e) => handleFieldChange(index, "type", e.target.value)}
            >
              <option value="input">Input Field</option>
              <option value="editor">CKEditor</option>
            </select>
          </InputField>
        </div>
      ))}

      <div className="d-flex justify-content-center mb-3">
        <button
          className="btn btn-outline-primary load-more-btnn"
          onClick={handleSave}
        >
          <FiPlus className="me-1" />
          Add Section
        </button>
      </div>
    </div>
  );
};

export default AddCustomSectionModal;
