import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { InputField } from "../../pages/AdminPanel/Tournaments/AddEvent";
import { EditorWrapper } from "../../pages/AdminPanel/Tournaments/AddEvent/style";

const DynamicFields = ({ fields, onChange }) => {
  const handleInputChange = (index, value) => {
    onChange((prev) =>
      prev.map((field, i) => (i === index ? { ...field, value } : field))
    );
  };

  return (
    <>
      {fields.map((field, index) => (
        <div key={index} className="mb-3">
          {field.type === "input" ? (
            <InputField
              label={field.label}
              placeholder="Enter value"
              extraProps={{
                value: field.value,
                onChange: (e) => handleInputChange(index, e.target.value),
              }}
            />
          ) : (
            <div>
              <EditorWrapper>
                <label>{field.label}</label>
                <CKEditor
                  editor={ClassicEditor}
                  data={field.value}
                  onChange={(_, editor) =>
                    handleInputChange(index, editor.getData())
                  }
                />
              </EditorWrapper>
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default DynamicFields;
