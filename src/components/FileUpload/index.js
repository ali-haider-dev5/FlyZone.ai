import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import UploadIcon from "../../assets/icons/upload-file-icon.svg";
import { useUploadImageMutation } from "../../features/user/api";
export const FileUpload = ({ onImageUploaded }) => {
    const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();
    const token = localStorage.getItem("authToken");
    const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
    const [preview, setPreview] = useState(null);

    const onDrop = useCallback(
        async (acceptedFiles) => {
            const file = acceptedFiles[0];
            if (!file) return;
            const formData = new FormData();
            formData.append("file", file);
            try {
                const response = await uploadImage({ data: formData, token });
                const url = response?.data?.url;
                if (url) {
                    const fullUrl = `https://api.flyzone.ai${url}`;
                    setPreview(fullUrl);
                    setUploadedImageUrl(fullUrl);
                    onImageUploaded(fullUrl);
                }
            } catch (err) {
                console.error("Upload failed:", err);
            }
        },
        [token, onImageUploaded]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
    });

    return (
        <div>
            <div
                {...getRootProps()}
                className={`mt-4 ${isDragActive ? "bg-gray-100" : "bg-white"}`}
            >
                <input {...getInputProps()} />
                <div className="upload-box text-center">
                    {isUploading && (
                        <div className="text-center mt-3">
                            <div className="loader-container">
                                <span className="loader"></span>
                            </div>
                            <p className="text-sm">Uploading image...</p>
                        </div>
                    )}
                    {preview && (
                        <div className="img-preview-wrapper">
                            <p className="text-sm text-gray-600">Image Preview:</p>
                            <img src={preview} alt="preview" className="img-preview" />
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

            {uploadedImageUrl && (
                <div className="mt-4 text-sm text-green-600">
                    Uploaded Image URL:{" "}
                    <a
                        href={uploadedImageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {uploadedImageUrl}
                    </a>
                </div>
            )}
        </div>
    );
};
