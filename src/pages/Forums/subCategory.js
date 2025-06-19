import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import { BiPlus } from "react-icons/bi";
import {
  useCreateThreadMutation,
  useGetOneThreadCommentsMutation,
  useGetForumsTypesMutation,
} from "../../features/forum/api";
import { getTokenFromLocalStorage } from "../../utils/helpers";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import axios from "axios";
import Line from "../../assets/images/small-line.svg";
import "../../assets/css/forumTable.css";

const schema = yup.object().shape({
  name: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

const dummyCategoryData = {
  title: "Community Tech Forum",
  threads: [
    {
      id: "thread1",
      title: "Best Fishing GPS Devices",
      description: "Let's discuss the top GPS setups for ocean fishing.",
      createdDate: "2025-12-01T12:00:00Z",
    },
    {
      id: "thread2",
      title: "Simrad vs. Lowrance Debate",
      description: "Which one do you prefer and why? Share your insights.",
      createdDate: "2025-12-02T08:30:00Z",
    },
    {
      id: "thread3",
      title: "Solar Power for Boats",
      description: "Share your solar panel setups and power management tips.",
      createdDate: "2025-12-03T10:15:00Z",
    },
    {
      id: "thread4",
      title: "Underwater Drones for Fishing",
      description: "Explore how tech is changing how we locate fish.",
      createdDate: "2025-12-04T14:45:00Z",
    },
  ],
};

export default function SubCategoryTable() {
  const { id } = useParams();
  const [addThread, setAddThread] = useState(false);
  const [categories, setCategories] = useState([]);
  const [createThread, { isLoading: isCreating }] = useCreateThreadMutation();
  const [GetComments] = useGetOneThreadCommentsMutation();
  const [CommentsCounts, setCommentsCounts] = useState({});
  const [uploadImageUrl, setUploadImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [GetFormsTypesId] = useGetForumsTypesMutation();
  const [imagePreview, setImagePreview] = useState(null);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [setImage] = useState(null);
  const [loadingImageFile, setLoadingImageFile] = useState(false);
  const token = localStorage.getItem("authToken");
  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setImage(file);
      setImagePreview(fileURL);
      setLoadingImageFile(true);
      const imageFormData = new FormData();
      imageFormData.append("file", file);

      try {
        const uploadRes = await axios.post(
          `${process.env.REACT_APP_DEV_URL}/upload/image`,
          imageFormData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (uploadRes) {
          setUploadImageUrl(`https://api.flyzone.ai${uploadRes.data.url}`);
        } else {
          toast.error("Image upload failed.");
        }
      } catch (err) {
        console.error("Image upload error:", err);
        toast.error("Image upload error. Please try again.");
      } finally {
        setLoadingImageFile(false);
      }
    }
  };

  // const handleVideoChange = (event) => {
  //   const file = event.target.files[0];
  //   if (file) {
  //     const fileURL = URL.createObjectURL(file);
  //     setVideo(file);
  //     setVideoPreview(fileURL);
  //     setVideoType(file.type);
  //   }
  // };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: "", description: "", image: "", video: "" },
  });
  const onSubmit = async (data) => {
    try {
      const payload = {
        title: data.name,
        description: data.description,
        forum: id,
        mediaUrl: uploadImageUrl,
        mediaType: "image",
      };
      // const formData = convertToFormData(payload);
      const response = await createThread(payload).unwrap();

      if (response?.success) {
        toast.success(response?.message);
        reset();
        GetCategoryData();
        setAddThread(false);
      } else {
        toast.error(response?.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const GetCategoryData = async () => {
    setLoading(true);
    try {
      const response = await GetFormsTypesId(id);
      const categoryData = response?.data || {};
      setCategories(categoryData);
      if (categoryData?.threads?.length > 0) {
        fetchCommentsCounts(categoryData?.threads);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    GetCategoryData();
  }, [id, GetFormsTypesId]);

  const fetchCommentsCounts = async (subCategories) => {
    let threadData = {};
    for (const thread of subCategories) {
      try {
        const response = await GetComments(thread.id);
        threadData[thread.id] = response?.data?.messages?.length || 0;
      } catch (error) {
        threadData[thread.id] = 0;
      }
    }
    setCommentsCounts(threadData);
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      const tokenValidation = await getTokenFromLocalStorage();
      setIsUserLoggedIn(!!tokenValidation.token);
    };
    checkLoginStatus();
  }, []);

  useEffect(() => {
    // Replace API call temporarily with dummy data for UI preview
    setCategories(dummyCategoryData);
    setLoading(false);
  }, []);

  return (
    <>
      <div className="container layout-space d-flex justify-content-end">
        <Button
          startIcon={<BiPlus />}
          onClick={() => setAddThread(true)}
          text="Add Thread"
          disabled={!isUserLoggedIn}
        />
      </div>

      <div className="container forum-container">
        <div>
          {loading ? (
            <div className="d-flex justify-content-center align-items-center mt-4">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : (
            <>
              <h2 className="text-center mb-5">{categories?.title}</h2>
              <div className="main-forum-table ">
                <div className="forum-table-head">
                  <div className="head">
                    <p>Threads</p>
                  </div>
                  <div className="head">
                    <p>Posted On</p>
                  </div>
                  <div className="head text-center">
                    <p>Comments</p>
                  </div>
                </div>

                {categories?.threads?.length === 0 ? (
                  <p className="text-center mt-4">No subcategories available</p>
                ) : (
                  categories?.threads?.map((forum, index) => (
                    <Link
                      to={`/forum/detail/${forum.id}`}
                      key={forum.id}
                      className="text-decoration-none text-black"
                    >
                      <div
                        className={`forum-table-body ${
                          index === categories?.threads?.length - 1
                            ? "last-item"
                            : ""
                        }`}
                      >
                        <div className="forum-column-1">
                          <h2>{forum.title}</h2>
                          {/* <p>
                            {forum.description.length > 70
                              ? forum.description.slice(0, 50) + "..."
                              : forum.description}
                          </p> */}
                        </div>
                        <div className="forum-column-2">
                          <h2>
                            {new Date(forum?.createdDate).toLocaleDateString()}
                          </h2>

                          <div className="forum-column-img">
                            {/* <p>By</p>
                                                        <div className="forum-img">
                                                            <img src={ForumImg} alt="forum-image" width={20} />
                                                        </div> */}
                            {/* <p>{new Date(forum?.created_at).toLocaleDateString()}</p> */}
                          </div>
                        </div>
                        <h2 className="text-center">
                          {CommentsCounts[forum.id] || 0}
                        </h2>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        {addThread && (
          <Modal show={addThread} handleClose={() => setAddThread(false)}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              style={{ position: "relative" }}
            >
              {/* 🟢 Loading Overlay */}
              {loadingImageFile && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(255,255,255,0.7)",
                    zIndex: 10,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Uploading...</span>
                  </div>
                </div>
              )}

              <div className="text-center">
                <h1>Add Thread</h1>
                <img src={Line} alt="no-icon" />
              </div>

              <div className="modal-inner-content">
                <div className="d-flex flex-column gap-3">
                  {/* Title Input */}
                  <label>Title</label>
                  <input
                    type="text"
                    placeholder="Title"
                    className="w-100"
                    name="name"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-danger">{errors.name.message}</p>
                  )}

                  {/* Description Input */}
                  <label>Description</label>
                  <textarea
                    placeholder="Description"
                    className="w-100"
                    name="description"
                    {...register("description")}
                  />
                  {errors.description && (
                    <p className="text-danger">{errors.description.message}</p>
                  )}

                  {/* Image upload */}
                  <label>Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="w-100"
                    {...register("image", {
                      required: "Please upload an image",
                      validate: (file) =>
                        file[0]?.size < 5 * 1024 * 1024 ||
                        "Image must be less than 5MB",
                    })}
                    onChange={handleImageChange}
                  />

                  {imagePreview && (
                    <div className="mt-3 text-center">
                      <img
                        src={imagePreview}
                        alt=" Preview"
                        className="img-fluid"
                        width={100}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="d-flex gap-3 justify-content-center">
                <Button
                  width="180px"
                  text="Close"
                  onClick={() => setAddThread(false)}
                />
                <Button
                  width="180px"
                  type="submit"
                  disabled={loadingImageFile}
                  text={
                    isCreating ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>{" "}
                        Submitting...
                      </>
                    ) : (
                      "Submit"
                    )
                  }
                />
              </div>
            </form>
          </Modal>
        )}

        <ToastContainer />
      </div>
    </>
  );
}
