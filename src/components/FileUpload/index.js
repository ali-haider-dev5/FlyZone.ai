import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import UploadIcon from "../../assets/icons/upload-file-icon.svg";
import { useUploadImageMutation } from "../../features/user/api";

export const FileUpload = ({ onImageUploaded, isMulti, defaultImages }) => {
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();
  const token = localStorage.getItem("authToken");

  const [preview, setPreview] = useState(isMulti ? [] : null);

  useEffect(() => {
    if (!defaultImages || (Array.isArray(defaultImages) && defaultImages.length === 0)) {
      return;
    }
  
   if (isMulti) {
  if (Array.isArray(defaultImages)) {
    setPreview(defaultImages);
  } else {
    setPreview([defaultImages])
  }
} else {
  if (typeof defaultImages === "string") {
    setPreview(defaultImages); 
  } else if (Array.isArray(defaultImages)) {
    setPreview(defaultImages[0] || null);
  }
}
  }, [defaultImages, isMulti]); 
 
  const onDrop = useCallback(
    async (acceptedFiles) => {
      if (!acceptedFiles || acceptedFiles.length === 0) return;

      if (isMulti) {
        const uploadedUrls = [];

        for (const file of acceptedFiles) {
          const formData = new FormData();
          formData.append("file", file);
          try {
            const response = await uploadImage({ data: formData, token });
            const url = response?.data?.url;
            if (url) {
                 const uploadUrl = process.env.REACT_APP_DEV_URL.replace(
            /\/api\/?$/,
            ""
          );
              const fullUrl = `${uploadUrl}${url}`;
              uploadedUrls.push(fullUrl);
            }
          } catch (err) {
            console.error("Upload failed for a file:", err);
          }
        }

        if (uploadedUrls.length > 0) {
          setPreview((prev) => {
            const newArray = [...prev, ...uploadedUrls];
            onImageUploaded(newArray);
            return newArray;
          });
        }
      } else {
        const file = acceptedFiles[0];
        const formData = new FormData();
        formData.append("file", file);

        try {
          const response = await uploadImage({ data: formData, token });
          const url = response?.data?.url;
          if (url) {
                       const uploadUrl = process.env.REACT_APP_DEV_URL.replace(
            /\/api\/?$/,
            ""
          );
            const fullUrl = `${uploadUrl}${url}`;
            setPreview(fullUrl);
            onImageUploaded(fullUrl);
          }
        } catch (err) {
          console.error("Upload failed:", err);
        }
      }
    },
    [token, uploadImage, isMulti, onImageUploaded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: isMulti,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`mt-3 ${isDragActive ? "bg-gray-100" : "bg-white"}`}
      >
        <input {...getInputProps()} />
        <div className="upload-box text-center ">
          {isUploading && (
            <div className="text-center mt-3">
              <div className="loader-container">
                <span className="loader"></span>
              </div>
              <p className="text-sm">Uploading image...</p>
            </div>
          )}

          {isMulti && preview.length > 0 && (
            <div className="img-preview-wrapper">
              <p className="text-sm text-gray-600">Image Previews:</p>
              {preview.map((imgUrl, index) => (
                <img
                  key={index}
                  src={imgUrl}
                  height="160px"
                  alt={`preview-${index}`}
                  className="img-preview"
                />
              ))}
            </div>
          )}

          {!isMulti && preview && (
            <div className="img-preview-wrapper">
              <p className="text-sm text-gray-600">Image Preview:</p>
              <img src={preview} alt="preview"   height="160px" className="img-preview" />
            </div>
          )}

          <div className="d-flex gap-2">
            <img src={UploadIcon} alt="upload-icon" />
            Drag and Drop Files here or{" "}
            <span className="choose-file cursor-pointer">choose file</span>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between mt-2">
        <p className="text-gray-500 text-sm">
          Files Supported: PDF, XLSX, Images
        </p>
        <p className="text-gray-500 text-sm">Maximum size: 5MB</p>
      </div>

      {isMulti && preview.length > 0 && (
        <div className="mt-4 text-sm text-green-600">
          Uploaded Image URLs:
          <ul>
            {preview.map((url, idx) => (
              <li key={idx}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!isMulti && preview && (
        <div className="mt-4 text-sm text-green-600">
          Uploaded Image URL:{" "}
          <a href={preview} target="_blank" rel="noopener noreferrer">
            {preview}
          </a>
        </div>
      )}
    </div>
  );
};
