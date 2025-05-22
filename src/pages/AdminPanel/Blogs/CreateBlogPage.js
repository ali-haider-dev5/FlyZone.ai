import React, { useState } from "react";
import { toast,ToastContainer } from "react-toastify";
import {useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { IoArrowBack } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { AddBlogWrapper, InputWrapper } from "./style";
import { FileUpload } from "../../../components/FileUpload/index";
import { useAddBlogDetailsMutation } from "../../../features/blog/api";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const CreateBlogPage = () => {
   const navigate = useNavigate();
  const [imageUpload, setImageUpload] = useState("");
  const { register, handleSubmit, setValue } = useForm();
  const [editorData, setEditorData] = useState("");
  const user = useSelector((s) => s.user?.user);
  const [addBlogDetails, { isLoading, isSuccess, isError }] =
    useAddBlogDetailsMutation();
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
    userId: user.id,
    descriptionHtml: editorData,
    titlePhotoUrl: imageUpload,
  };

  try {
    await addBlogDetails(payload).unwrap();
    toast.success("Blog created successfully!");
    navigate("/admin-dashboard/blogs"); // ✅ redirect to main blog list
  } catch (error) {
    toast.error("Failed to create blog. Please try again.");
    console.error("Blog creation error:", error);
  }
};;

  return (
    <AddBlogWrapper>
      <ToastContainer />
      <div className="d-flex gap-2 align-items-center">
        <IoArrowBack className="cursor-pointer" onClick={()=>navigate(-1)} />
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
                  {...register("category")}
                />
              </InputWrapper>
              <InputWrapper>
                <label>Heading</label>
                <textarea
                  rows={4}
                  placeholder="Add heading here...."
                  {...register("heading")}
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
                  }}
                  onReady={(editor) => {
                    editor.ui.view.editable.element.style.minHeight = "400px";
                  }}
                  onChange={handleCKEditorChange}
                />
              </InputWrapper>
            </div>
            <div className="col-md-12">
              <button type="submit " className="btn btn-primary mt-3 w-100">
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
