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
              placeholder={`Write ${field.label}  Here`}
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
                  config={{
                    placeholder: `Write ${field.label}  Here`,
                    heading: {
                      options: [
                        {
                          model: "paragraph",
                          title: "Paragraph",
                          class: "ck-heading_paragraph",
                        },
                        {
                          model: "heading1",
                          view: "h1",
                          title: "Heading 1",
                          class: "ck-heading_heading1",
                        },
                        {
                          model: "heading2",
                          view: "h2",
                          title: "Heading 2",
                          class: "ck-heading_heading2",
                        },
                        {
                          model: "heading3",
                          view: "h3",
                          title: "Heading 3",
                          class: "ck-heading_heading3",
                        },
                        {
                          model: "heading4",
                          view: "h4",
                          title: "Heading 4",
                          class: "ck-heading_heading4",
                        },
                        {
                          model: "heading5",
                          view: "h5",
                          title: "Heading 5",
                          class: "ck-heading_heading5",
                        },
                        {
                          model: "heading6",
                          view: "h6",
                          title: "Heading 6",
                          class: "ck-heading_heading6",
                        },
                      ],
                    },
                    toolbar: [
                      "undo",
                      "redo",
                      "|",
                      "heading",
                      "|",
                      "bold",
                      "italic",
                      "|",
                      "link",
                      "|",
                      "bulletedList",
                      "numberedList",
                      "|",
                      "blockQuote",
                      "|",
                      "insertTable",
                      "|",
                      "outdent",
                      "indent",
                      "|",
                      "alignment",
                      "|",
                      "formatPainter",
                      "|",
                      "mediaEmbed",
                    ],
                    removePlugins: [
                      "Image",
                      "ImageCaption",
                      "ImageStyle",
                      "ImageToolbar",
                      "ImageUpload",
                      "ImageInsert",
                      "Base64UploadAdapter",
                      "CKFinderUploadAdapter",
                      "EasyImage",
                      "CKBox",
                      "CKFinder",
                    ],
                  }}
                  onReady={(editor) => {
                    editor.ui.view.editable.element.style.minHeight = "125px";
                  }}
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
