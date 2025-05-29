import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { IoArrowBack } from "react-icons/io5";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUser } from "../../../features/user/userSlice";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import { FileUpload } from "../../../components/FileUpload/index";
import { useAddBlogDetailsMutation } from "../../../features/blog/api";
import { AddBlogWrapper, InputWrapper } from "./style";
import { useUploadImageMutation } from "../../../features/user/api"; // import your upload function

const CreateBlogPage = () => {
  const navigate = useNavigate();
  const [uploadImage] = useUploadImageMutation();
  const [editorData, setEditorData] = useState("");
  const [imageUpload, setImageUpload] = useState("");
  const { register, handleSubmit, setValue } = useForm();
  const user = useSelector(selectUser);
  const [addBlogDetails] = useAddBlogDetailsMutation();
  const token = localStorage.getItem("authToken");

  function MyCustomUploadAdapterPlugin(editor) {
    editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
      return new MyUploadAdapter(loader);
    };
  }

  class MyUploadAdapter {
    constructor(loader) {
      this.loader = loader;
    }

    async upload() {
      const file = await this.loader.file;
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await uploadImage({
          data: formData,
          token: token,
        });

        const relativeUrl = response?.data?.url;

        if (!relativeUrl) {
          throw new Error("Image upload response missing URL");
        }

        const baseUrl = process.env.REACT_APP_DEV_URL?.replace(/\/api\/?$/, "");
        const fullUrl = relativeUrl.startsWith("http")
          ? relativeUrl
          : `${baseUrl}${relativeUrl}`;

        console.log("✅ Uploaded image URL:", fullUrl);

        return {
          default: fullUrl,
        };
      } catch (err) {
        console.error("Image upload failed:", err);
        throw err;
      }
    }

    abort() {
    }
  }

  const handleCKEditorChange = (event, editor) => {
    const data = editor.getData();
    setEditorData(data);
    setValue("content", data);
  };

  const onSubmit = async (data) => {
    const slug = data.heading
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "_");

    const payload = {
      ...data,
      slug,
      userId: user?.user?.id,
      descriptionHtml: editorData,
      titlePhotoUrl: imageUpload,
    };

    try {
      await addBlogDetails(payload).unwrap();
      toast.success("Blog created successfully!");
      navigate("/admin-dashboard/blogs");
    } catch (error) {
      console.error("Failed to create blog:", error);
      toast.error("Failed to create blog. Please try again.");
    }
  };

  return (
    <AddBlogWrapper>
      <ToastContainer />
      <div className="d-flex gap-2 align-items-center">
        <IoArrowBack className="cursor-pointer" onClick={() => navigate(-1)} />
        <h4>Create a Blog</h4>
      </div>
      <span className="caption">Here you can create the blog.</span>
      <div className="divider" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="add-blog-post">
          <div className="row">
            <div className="col-md-6">
              <InputWrapper>
                <label>Category</label>
                <input
                  type="text"
                  placeholder="Type category here...."
                  {...register("category", { required: true })}
                />
              </InputWrapper>
              <InputWrapper>
                <label>Heading</label>
                <textarea
                  rows={4}
                  placeholder="Add heading here...."
                  {...register("heading", { required: true })}
                />
              </InputWrapper>
            </div>
            <div className="col-md-6">
              <FileUpload onImageUploaded={(url) => setImageUpload(url)} />
            </div>
            <div className="col-md-12">
              <InputWrapper>
                <label>Detailed Content</label>
                <CKEditor
                  editor={ClassicEditor}
                  data={editorData}
                  config={{
                    placeholder: "Write full blog content here...",
                    extraPlugins: [MyCustomUploadAdapterPlugin],
                  }}
                  onReady={(editor) => {
                    editor.ui.view.editable.element.style.minHeight = "400px";
                  }}
                  onChange={handleCKEditorChange}
                />
              </InputWrapper>
            </div>
            <div className="col-md-12">
              <button type="submit" className="btn btn-primary mt-3 w-100">
                Submit Blog
              </button>
            </div>
          </div>
        </div>
      </form>
    </AddBlogWrapper>
  );
};

export default CreateBlogPage;
