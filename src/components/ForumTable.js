import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "../assets/css/forumTable.css";
import {
  useGetCategoryGroupMutation,
  useGetTopicsByIdMutation,
} from "../features/forum/api";
import ForumDetail from "../pages/Forums/forumDetail.js";
import Modal from "../components/Modal";
import Button from "../components/Button";
import { BiPlus } from "react-icons/bi";
import { ToastContainer, toast } from "react-toastify";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCreateThreadMutation } from "../features/forum/api";
import axios from "axios";
import { getTokenFromLocalStorage } from "../utils/helpers.js";

export default function ForumTable() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const [showAllThreads, setShowAllThreads] = useState(false);
  const [addThread, setAddThread] = useState(false);
  const [uploadImageUrl, setUploadImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [loadingImageFile, setLoadingImageFile] = useState(false);
  const [createThread, { isLoading: isCreating }] = useCreateThreadMutation();

  const [GetCategory] = useGetCategoryGroupMutation();
  const [getTopicById] = useGetTopicsByIdMutation();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await GetCategory();
        const fetched = response?.data?.categories;
        setCategories(fetched && fetched.length > 0 ? fetched : []);
      } catch (error) {
        console.error(error);
        setCategories([]);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleTopicClick = async (categoryId, topicId) => {
    try {
      const response = await getTopicById(topicId);
      const data = response?.data;
      if (data) {
        setSelectedCategoryId(categoryId);
        setSelectedTopic(data);
        setShowAllThreads(false);
      }
    } catch (err) {
      console.error("Failed to fetch topic threads", err);
    }
  };

  const handleBackToForums = () => {
    setSelectedCategoryId(null);
    setSelectedTopic(null);
    setSelectedThreadId(null);
    setShowAllThreads(false);
  };

  const handleBackToThreads = () => {
    setSelectedThreadId(null);
  };

  const schema = yup.object().shape({
    name: yup.string().required("Title is required"),
    description: yup.string().required("Description is required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: "", description: "", image: "" },
  });

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setImagePreview(fileURL);
      setLoadingImageFile(true);

      const formData = new FormData();
      formData.append("file", file);

      try {
        const token = localStorage.getItem("authToken");
        const uploadRes = await axios.post(
          `${process.env.REACT_APP_DEV_URL}/upload/image`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (uploadRes?.data?.url) {
          setUploadImageUrl(`https://api.flyzone.ai${uploadRes.data.url}`);
        } else {
          toast.error("Image upload failed.");
        }
      } catch (err) {
        toast.error("Image upload error.");
      } finally {
        setLoadingImageFile(false);
      }
    }
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        title: data.name,
        description: data.description,
        topic: selectedTopic?.id,
        mediaUrl: uploadImageUrl,
        mediaType: "image",
      };
      const response = await createThread(payload).unwrap();
      if (response?.success) {
        toast.success(response.message);
        reset();
        try {
          const refetchedTopic = await getTopicById(selectedTopic.id).unwrap();
          if (refetchedTopic) {
            setSelectedTopic(refetchedTopic);
          }
        } catch (fetchError) {
          console.error(
            "Failed to refetch threads after thread creation",
            fetchError
          );
        }
        setAddThread(false);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Failed to create thread.");
    }
  };

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);
  const catToShow = selectedCategory || null;

  return (
    <div className="container forum-container my-4">
      {loading ? (
        <div className="d-flex justify-content-center align-items-center mt-4 p-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : selectedThreadId ? (
        <>
          <h2 className="mb-4 mt-4">
            {catToShow?.title} <span>Forums</span>
          </h2>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="forum-subTitle">Thread Details</div>
            <button
              className="btn btn-outline-secondary"
              onClick={handleBackToThreads}
            >
              ← Back to Threads
            </button>
          </div>
          <ForumDetail id={selectedThreadId} />
        </>
      ) : selectedTopic ? (
        <>
          <h2 className="mb-4 mt-4">
            {catToShow?.title} <span>Forums</span>
          </h2>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div>
              Topics Name{" "}
              <span className="forum-subTitle">› {selectedTopic.title}</span>
            </div>
            <div className="d-flex gap-2">
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-primary d-flex align-items-center gap-2"
                  onClick={() => setAddThread(true)}
                >
                  <span>
                    <BiPlus />
                  </span>
                  Add Thread
                </button>
              </div>
              <button
                className="btn btn-outline-secondary"
                onClick={handleBackToForums}
              >
                ← Back to Forums
              </button>
            </div>
          </div>
          <div className="main-forum-table">
            <div className="forum-table-head">
              <div className="head">
                <p>No.</p>
              </div>
              <div className="head">
                <p>Threads</p>
              </div>
              <div className="head">
                <p>Posted Date</p>
              </div>
              <div className="head">
                <p>Comments</p>
              </div>
              <div className="head">
                <p>Last Updated</p>
              </div>
            </div>

            {(selectedTopic.threads || [])
              .slice(0, showAllThreads ? undefined : 5)
              .map((thread, index) => (
                <div
                  key={thread.id}
                  className="forum-table-body cursor-pointer"
                  onClick={() => setSelectedThreadId(thread.id)}
                >
                  <div className="forum-column-1">
                    <h2>{index + 1}</h2>
                  </div>
                  <div className="forum-column-2">
                    <h2>{thread.title}</h2>
                  </div>
                  <div className="forum-column-2">
                    <h2>{new Date(thread.createdDate).toLocaleDateString()}</h2>
                  </div>
                  <div className="forum-column-1 text-center">
                    <h2>{thread.commentCount}</h2>
                  </div>
                  <div className="forum-column-2">
                    <p className="mb-0 fw-semibold">Last updated</p>
                    <small className="text-muted">
                      On {new Date(thread.updatedDate).toLocaleDateString()}{" "}
                      {new Date(thread.updatedDate).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </small>
                  </div>
                </div>
              ))}
          </div>

          {(selectedTopic.threads?.length || 0) > 5 && (
            <div className="text-end mt-3">
              <button
                className="btn btn-text"
                onClick={() => setShowAllThreads(!showAllThreads)}
              >
                {showAllThreads ? t("showLess") : t("seeAll")}
              </button>
            </div>
          )}
          <div className="d-flex justify-content-end mb-3"></div>
          {addThread && (
            <Modal show={addThread} handleClose={() => setAddThread(false)}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                style={{ position: "relative" }}
              >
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
                </div>

                <div className="modal-inner-content">
                  <div className="d-flex flex-column gap-3">
                    <label>Title</label>
                    <input
                      type="text"
                      placeholder="Title"
                      {...register("name")}
                      className="w-100"
                    />
                    {errors.name && (
                      <p className="text-danger">{errors.name.message}</p>
                    )}

                    <label>Description</label>
                    <textarea
                      placeholder="Description"
                      {...register("description")}
                      className="w-100"
                    />
                    {errors.description && (
                      <p className="text-danger">
                        {errors.description.message}
                      </p>
                    )}

                    <label>Upload Image</label>
                    <input
                      type="file"
                      accept="image/*"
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
                          alt="Preview"
                          className="img-fluid"
                          width={100}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex gap-3 justify-content-center mt-4">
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
        </>
      ) : (
        categories.map((cat) => (
          <div key={cat.id}>
            <h2 className="mb-4 mt-4">
              {cat.title} <span>Forums</span>
            </h2>
            <div className="main-forum-table mb-4">
              <div className="forum-table-head">
                <div className="head">
                  <p>No.</p>
                </div>
                <div className="head">
                  <p>Topics</p>
                </div>
                <div className="head">
                  <p>Posted date</p>
                </div>
                <div className="head">
                  <p>Threads</p>
                </div>
                <div className="head">
                  <p>Last Updated</p>
                </div>
              </div>

              {(cat.topics || [])
                .slice(0, showAllThreads ? undefined : 4)
                .map((topic, index) => (
                  <div
                    key={topic.id}
                    className="forum-table-body text-black cursor-pointer"
                    onClick={() => handleTopicClick(cat.id, topic.id)}
                  >
                    <div className="forum-column-1">
                      <h2>{index + 1}</h2>
                    </div>
                    <div className="forum-column-2">
                      <h2>{topic.title}</h2>
                      <p>
                        {topic.description?.length > 70
                          ? topic.description.slice(0, 70) + "..."
                          : topic.description}
                      </p>
                    </div>
                    <div className="forum-column-1">
                      <h2>
                        {new Date(topic.createdDate).toLocaleDateString()}
                      </h2>
                    </div>
                    <div className="forum-column-1 text-center">
                      <h2>{topic.threadCount}</h2>
                    </div>
                    <div className="forum-column-2">
                      <p className="mb-0 fw-semibold">Last updated</p>
                      <small className="text-muted">
                        On {new Date(topic.updatedDate).toLocaleDateString()}{" "}
                        {new Date(topic.updatedDate).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </small>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))
      )}
      <ToastContainer />
    </div>
  );
}
