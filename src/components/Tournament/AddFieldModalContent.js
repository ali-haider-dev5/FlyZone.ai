import { useState } from "react";
import { InputField } from "../../pages/AdminPanel/Tournaments/AddEvent";

function AddFieldModalContent({ onSave }) {
  const [fieldType, setFieldType] = useState("input");
  const [label, setLabel] = useState("");

  const handleSave = () => {
    if (!label.trim()) return;

    onSave({
      label,
      type: fieldType,
      value: "",
    });
  };

  return (
    <div>
      <div className="mb-3">
        <InputField
          label="Label"
          placeholder="Enter field label"
          extraProps={{
            value: label,
            onChange: (e) => setLabel(e.target.value),
          }}
        />
      </div>

      <div className="mb-3">
        <InputField label="Select Field Type">
          <select
            className="form-control"
            value={fieldType}
            onChange={(e) => setFieldType(e.target.value)}
          >
            <option value="input">Input Field</option>
            <option value="editor">CKEditor</option>
          </select>
        </InputField>
      </div>

      <div className="d-flex justify-content-center">
        <button
          className="btn btn-outline-primary load-more-btnn"
          onClick={handleSave}
        >
          Add Field
        </button>
      </div>
    </div>
  );
}

export default AddFieldModalContent;
