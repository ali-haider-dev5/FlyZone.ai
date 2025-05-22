import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { IoArrowBack } from "react-icons/io5";
import { useForm } from "react-hook-form";
import {
  AddBlogWrapper,
  InputWrapper,
} from "../../../pages/AdminPanel/Blogs/style.js";
import { FileUpload } from "../../../components/FileUpload/index";
import {
  useAddBlogDetailsMutation,
  useGetBlogDetailsMutation,
  useEditBlogDetailsMutation,
} from "../../../features/blog/api";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((s) => s.user?.user);

  const [imageUpload, setImageUpload] = useState("");
  const [editorData, setEditorData] = useState("");

  const [getBlogDetails, { data: blogDetailData }] =
    useGetBlogDetailsMutation();
  const [addBlogDetails] = useAddBlogDetailsMutation();
  const [editBlogDetails] = useEditBlogDetailsMutation();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const blogData = blogDetailData?.blog;
  useEffect(() => {
    if (id) getBlogDetails(id);
  }, [id]);

  useEffect(() => {
    if (blogData) {
      reset({
        category: blogData.category,
        heading: blogData.heading,
      });
      setEditorData(blogData.descriptionHtml || "");
      setImageUpload(blogData.titlePhotoUrl || "");
    }
  }, [blogData, reset]);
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
      id, // include blog id for update
      slug,
      userId: user?.id,
      descriptionHtml: editorData,
      titlePhotoUrl: imageUpload,
    };

    try {
      const response = await editBlogDetails(payload).unwrap(); // ideally this should be updateBlogDetails
      console.log("Updated:", response);
      navigate("/admin-dashboard/blogs"); // or wherever you redirect
    } catch (error) {
      console.error("Update failed:", error);
    }
  };
  console.log(imageUpload, "imageUpload");
  return (
    <AddBlogWrapper>
      <div className="d-flex gap-2 align-items-center">
        <IoArrowBack className="cursor-pointer" onClick={() => navigate(-1)} />
        <h4>Edit a Blog</h4>
      </div>
      <span className="caption">Here you can Edit the blog.</span>
      <div className="divider" />

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="add-blog-post">
          <div className="row">
            <div className="col-md-6">
              <InputWrapper>
                <label>Category</label>
                <input
                  type="text"
                  placeholder="Type category here..."
                  {...register("category")}
                />
              </InputWrapper>
              <InputWrapper>
                <label>Heading</label>
                <textarea
                  rows={4}
                  placeholder="Add heading here..."
                  {...register("heading")}
                />
              </InputWrapper>
            </div>
            <div className="col-md-6">
              <FileUpload
                onImageUploaded={(url) => setImageUpload(url)}
                defaultImages={imageUpload}
              />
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
              <button
                type="submit"
                className="btn btn-primary mt-3 w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating..." : "Update Blog"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </AddBlogWrapper>
  );
};

export default EditBlog;
