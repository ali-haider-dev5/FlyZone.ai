import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import Avatar from "react-avatar";
import { MdEdit } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import ReactPaginate from "react-paginate";
import { CiTrash } from "react-icons/ci";
import { IoIosAttach } from "react-icons/io";
import { useSocket } from "./socket";
import {
  useGetByIdThreadsMutation,
  useCreateCommentMutation,
  useGetOneThreadCommentsMutation,
  useGetThreadRepliesCommentsMutation,
  useCommentDeleteMutation,
} from "../../features/forum/api";
import {
  getTokenFromLocalStorage,
  convertToFormData,
} from "../../utils/helpers";
import "../../assets/css/forumDetails.css";
import "../../assets/css/forumTable.css";
import ThreadPic from "../../assets/images/thread-pic.svg";
import LikeSvg from "../../assets/images/like-svg.svg";
import ChatBot_Image from "../../assets/images/chatbot-icon.png";
import LikeIcon from "../../assets/icons/like-icon.svg";
import LikeComment from "../../assets/icons/like-comment.svg";
import commentIcon from "../../assets/icons/comment-icon.svg";
import { useSelector } from "react-redux";
import threadImg from "../../assets/images/thread.jpg";
import { BsEmojiWink } from "react-icons/bs";
import { BsThreeDots } from "react-icons/bs";
import { BsThreeDotsVertical } from "react-icons/bs";
import CommentSection from "./commentSection";

export default function ForumDetail() {
  const {
    joinThread,
    leaveThread,
    postComment,
    updateComment,
    onThreadComments,
    onThreadUpdate,
    onUserJoined,
    onUserLeft,
    isConnected,
  } = useSocket();
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");
  const [editedReplyImage, setEditedReplyImage] = useState(null);
  const [editedReplyImagePreview, setEditedReplyImagePreview] = useState(null);
  const [thread, setThread] = useState([]);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [uploadImageUrl, setUploadImageUrl] = useState("");
  const [newComment, setNewComment] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [image, setImage] = useState(null);
  const [loadingImageFile, setLoadingImageFile] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [newComments, setNewComments] = useState([]);
  const [reply, setReply] = useState("");
  const [GetThreadById] = useGetByIdThreadsMutation();
  const [GetComments] = useGetOneThreadCommentsMutation();
  const [DeleteComments] = useCommentDeleteMutation();
  const [GetAllComments] = useGetThreadRepliesCommentsMutation();
  const [createComment] = useCreateCommentMutation();
  const [activeReplyIndex, setActiveReplyIndex] = useState(null);
  const [threadIds, setThreadIds] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [editingReplyId, setEditingReplyId] = useState(null);
  const [isOpenId, setIsOpenId] = useState(false);
  const [isOpenReplyId, setIsOpenReplyId] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editedCommentContent, setEditedCommentContent] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [editedCommentImage, setEditedCommentImage] = useState(null);
  const [editedCommentImagePreview, setEditedCommentImagePreview] =
    useState(null);
  const menuRef = useRef();
  const menuRefReply = useRef();
  const [editedReplyContent, setEditedReplyContent] = useState("");
  const [activeUsers, setActiveUsers] = useState(new Set());
  const commentsPerPage = 5;
  const [showInput, setShowInput] = useState(false);
  const userData = useSelector((state) => state.user?.user);
  const [activeMenuId, setActiveMenuId] = useState(null);

  const toggleMenu = (id) => {
    setActiveMenuId((prev) => (prev === id ? null : id));
  };
  const [user, setUser] = useState(userData);
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, [userData]);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  const startIndex = currentPage * commentsPerPage;
  const paginatedComments = newComments
    .slice()
    .reverse()
    .slice(startIndex, startIndex + commentsPerPage);

  const handleReplyClick = (index, id) => {
    setActiveReplyIndex(activeReplyIndex === index ? null : index);
    setThreadIds(id);
  };
  const handleGetAllComments = async () => {
    if (id) {
      try {
        const response = await GetComments(id);
        if (response?.data) {
          setComments(response?.data);
        }
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
    }
  };
  const threadId = comments?.id;
  useEffect(() => {
    handleGetAllComments();
  }, [id]);

  const handleReplySubmit = () => {
      const threadId = threadIds;
      const content = reply;
      const isReply = true;
      const commentId = activeReplyIndex;
      const imageUrl = uploadImageUrl ? uploadImageUrl : null;
      setReply("");
      setShowReplyInput(false);
      console.log(imageUrl,"imageUrl")
      postComment(threadId, content, isReply, commentId, imageUrl);
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      const tokenValidation = await getTokenFromLocalStorage();
      setIsUserLoggedIn(!!tokenValidation.token);
    };
    checkLoginStatus();
  }, []);

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const cleanedName = file.name.replace(/\s+/g, "_");
      const renamedFile = new File([file], cleanedName, { type: file.type });
      const fileURL = URL.createObjectURL(renamedFile);
      setImage(renamedFile);
      setImagePreview(fileURL);
      setLoadingImageFile(true);

      const imageFormData = new FormData();
      imageFormData.append("file", renamedFile);

      try {
        const uploadRes = await axios.post(
          `${process.env.REACT_APP_DEV_URL}/upload/image`,
          imageFormData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        if (uploadRes) {
          console.log(uploadRes,"uploadRes")
          const uploadUrl = process.env.REACT_APP_DEV_URL.replace(
            /\/api\/?$/,
            ""
          );
          const fullUrl = `${uploadUrl}${uploadRes.data.url}`;
          setUploadImageUrl(encodeURI(fullUrl));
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

  useEffect(() => {
    if (!threadId || !isConnected) return;

    joinThread(threadId);

    const handleThreadComments = ({ threadId: receivedThreadId, comments }) => {
      if (receivedThreadId === threadId) {
        setNewComments(comments.comments);
      }
    };

    const handleThreadUpdate = ({ threadId: receivedThreadId, comments }) => {
      if (receivedThreadId === threadId) {
        setNewComments(comments.comments);
      }
    };

    const handleUserJoined = ({ userId }) => {
    };

    const handleUserLeft = ({ userId }) => {
    };

    const cleanups = [
      onThreadComments(handleThreadComments),
      onThreadUpdate(handleThreadUpdate),
      onUserJoined(handleUserJoined),
      onUserLeft(handleUserLeft),
    ];

    return () => {
      leaveThread(threadId);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [threadId, isConnected, refreshTrigger]);

  const handleSubmit = (e) => {
    if (newComment.trim()) {
      const imageUrl = uploadImageUrl ? uploadImageUrl : null;
      postComment(threadId, newComment, false, null, imageUrl);
      setNewComment("");
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      if (newComment.trim()) {
        handleSubmit();
        setNewComment("");
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpenId(false);
      }
      if (menuRefReply.current && !menuRefReply.current.contains(e.target)) {
        setIsOpenReplyId(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMenuClick = (id) => {
    setIsOpenId((prev) => (prev === id ? null : id));
  };
  const handleReplyMenu = (id) => {
    setIsOpenReplyId((prev) => (prev === id ? null : id));
  };
  const handleUpdateReply = async (replyId, commentId) => {
    try {
      let imageUrl = null;

      if (editedReplyImage) {
        const formData = new FormData();
        formData.append("file", editedReplyImage);

        const uploadRes = await axios.post(
          `${process.env.REACT_APP_DEV_URL}/upload/image`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        if (uploadRes?.data?.url) {
          const uploadUrl = process.env.REACT_APP_DEV_URL.replace(
            /\/api\/?$/,
            ""
          );
          imageUrl = `${uploadUrl}${uploadRes.data.url}`;
        }
      }
  
      updateComment(commentId, editedReplyContent, true, imageUrl, replyId);
      setRefreshTrigger((prev) => !prev);
      setEditingReplyId(null);
      setEditedReplyContent("");
      setEditedReplyImage(null);
      setEditedReplyImagePreview(null);
    } catch (err) {
      console.error("Failed to update reply:", err);
      toast.error("Failed to update reply");
    }
  };
  const handleUpdateComment = async (commentId) => {
    try {
      let imageUrl = null;

      if (editedCommentImage) {
        const formData = new FormData();
        formData.append("file", editedCommentImage);

        const uploadRes = await axios.post(
          `${process.env.REACT_APP_DEV_URL}/upload/image`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (uploadRes?.data?.url) {
          const uploadUrl = process.env.REACT_APP_DEV_URL.replace(
            /\/api\/?$/,
            ""
          );
          imageUrl = `${uploadUrl}${uploadRes.data.url}`;
        }
      }

      updateComment(commentId, editedCommentContent, false, imageUrl, null);
      setRefreshTrigger((prev) => !prev);
      setEditingCommentId(null);
      setEditedCommentContent("");
      setEditedCommentImage(null);
      setEditedCommentImagePreview(null);
    } catch (err) {
      console.error("Failed to update comment:", err);
      toast.error("Failed to update comment");
    }
  };

  console.log(uploadImageUrl, "newComment");
  return (
    <>
      <ToastContainer />
      <div className="container layout-space ">
        <div className="page-details">
          <CommentSection comments={comments} user={user} />
          <div className="main-forum-detail1 ">
            <div>
              <div className="d-flex align-items-center gap-3">
                <div className="d-flex align-items-center gap-2">
                  <img src={LikeIcon} alt="no-icon" />
                  <span className="fw-semibold text-dark">910</span>
                </div>
                <div className="divider" />
                <div
                  className="d-flex align-items-center gap-2 cursor-pointer"
                  onClick={() => {
                    if (!isUserLoggedIn) {
                      toast.warning("You need to log in to comment.");
                      navigate("/login");
                    } else {
                      setShowInput((prev) => !prev);
                    }
                  }}
                >
                  <img src={commentIcon} alt="no-icon" />
                  <span className="fw-semibold text-dark">
                    {paginatedComments.length}
                  </span>
                </div>
              </div>
              {showInput && isUserLoggedIn && (
                <>
                  <div className="mt-lg-0 mt-2 py-3" data-label="Quote">
                    <div className="d-flex align-items-start gap-3">
                      <Avatar
                        src={user?.imageUrl}
                        size="40"
                        name={user?.firstName}
                        round={true}
                      />
                      <div className="flex-grow-1 position-relative w-100">
                        <div className="bg-light comennt-bar d-flex align-items-center px-3 py-2 border">
                          <input
                            className="form-control border-0 bg-transparent shadow-none px-0 py-1"
                            placeholder="Type somethingsssss..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyDown={handleKeyDown}
                            style={{
                              resize: "none",
                              overflow: "hidden",
                              height: "32px",
                            }}
                          />

                          <button
                            type="button"
                            className="btn btn-link p-0 ms-2"
                          >
                            <BsEmojiWink size={18} className="text-dark" />
                          </button>

                          <label className="btn btn-link p-0 ms-2 m-0">
                            <IoIosAttach size={20} className="text-dark" />
                            <input
                              type="file"
                              onChange={handleImageChange}
                              hidden
                            />
                          </label>

                          <button
                            className="btn btn-primary  send-btn-color  ms-2 pointer:cursor"
                            onClick={handleSubmit}
                            disabled={!isUserLoggedIn || loadingImageFile}
                          >
                            {loadingImageFile ? (
                              "uploading...."
                            ) : (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="12"
                                height="13"
                                viewBox="0 0 12 13"
                                fill="none"
                              >
                                <path
                                  d="M11.9912 1.30305L10.4919 11.0309C10.4749 11.1441 10.4323 11.252 10.3672 11.3461C10.3022 11.4403 10.2164 11.5183 10.1165 11.5742C10.0166 11.63 9.90517 11.6623 9.79087 11.6684C9.67657 11.6745 9.56239 11.6543 9.4571 11.6094L6.58979 10.411L5.39775 12.1983C5.35726 12.2707 5.29809 12.331 5.22639 12.3729C5.15469 12.4148 5.07308 12.4366 4.99006 12.4363C4.8608 12.4363 4.73684 12.3849 4.64544 12.2935C4.55404 12.2021 4.50269 12.0781 4.50269 11.9488V9.69591C4.50213 9.5293 4.55711 9.36726 4.65894 9.23539L9.74993 2.68875L2.86881 8.8825L0.465076 7.88281C0.331897 7.82731 0.217483 7.73469 0.135474 7.61597C0.0534648 7.49725 0.00732015 7.35745 0.00254079 7.21324C-0.0092386 7.07295 0.0201122 6.93226 0.0870042 6.80839C0.153896 6.68451 0.25543 6.58282 0.379192 6.51573L10.8789 0.535168C11.0012 0.465148 11.1409 0.431093 11.2818 0.436919C11.4227 0.442745 11.559 0.488214 11.6752 0.5681C11.7914 0.647985 11.8827 0.759044 11.9386 0.888506C11.9945 1.01797 12.0127 1.16058 11.9912 1.29994V1.30305Z"
                                  fill="white"
                                />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="post-section-0">
            <div>
              {paginatedComments.length > 0 &&
                paginatedComments.map((cmt, index) => (
                  <div key={index}>
                    <div className="forum-post d-flex gap-2 flex-column">
                      <div className="post-sub-section-0 box-shadow-added1 d-flex flex-column  w-100">
                        <div className="d-flex gap-2 align-items-start mt-4 flex-column">
                          {cmt?.user?.profile_image ? (
                            <>
                              <img src={cmt?.user?.profile_image} />
                              <h3>{cmt?.user?.firstName}</h3>
                              <p className="white-space">
                                {cmt?.createdAt
                                  ? new Date(cmt.createdAt).toLocaleString([], {
                                      year: "numeric",
                                      month: "2-digit",
                                      day: "2-digit",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                  : "Loading..."}
                              </p>
                            </>
                          ) : (
                            <div className="d-flex flex-column w-100">
                              <div className="d-flex gap-2 justify-content-center align-items-center mb-3">
                                <Avatar
                                  src={cmt?.user?.profile_image}
                                  size="40"
                                  name={user?.firstName}
                                  round={true}
                                />
                                <div className="d-flex flex-column date-sec">
                                  <div
                                    className="position-relative"
                                    ref={menuRef}
                                  >
                                    <h6 className="mb-0">
                                      {cmt?.user?.firstName}
                                    </h6>
                                    {(cmt.user.id === user.id ||
                                      user.role === "admin") && (
                                      <div
                                        className="delete-comment"
                                        onClick={() => handleMenuClick(cmt.id)}
                                      >
                                        <BsThreeDotsVertical />
                                      </div>
                                    )}
                                    {isOpenId === cmt.id && (
                                      <ul
                                        className="popup-menu"
                                        ref={menuRef}
                                        style={{
                                          position: "absolute",
                                          top: "100%",
                                          right: 0,
                                          background: "#fff",
                                          boxShadow:
                                            "0 2px 8px rgba(0,0,0,0.15)",
                                          borderRadius: "8px",
                                          listStyle: "none",
                                          padding: "0.5rem 0",
                                          margin: "0",
                                          zIndex: 999,
                                        }}
                                      >
                                        <li
                                          style={{
                                            padding: "8px 16px",
                                            cursor: "pointer",
                                          }}
                                        >
                                          Report Comment
                                        </li>
                                        <li
                                          style={{
                                            padding: "8px 16px",
                                            cursor: "pointer",
                                          }}
                                          onClick={() => {
                                            setEditingCommentId(cmt.id);
                                            setEditedCommentContent(
                                              cmt.content
                                            );
                                            setEditedCommentImagePreview(
                                              cmt.imageUrl || null
                                            );
                                            setIsOpenId(false);
                                          }}
                                        >
                                          Edit
                                        </li>
                                        <li
                                          style={{
                                            padding: "8px 16px",
                                            cursor: "pointer",
                                          }}
                                        >
                                          Delete
                                        </li>
                                      </ul>
                                    )}
                                  </div>
                                  <p>
                                    {comments?.createdDate
                                      ? new Date(
                                          comments.createdDate
                                        ).toLocaleString([], {
                                          year: "numeric",
                                          month: "2-digit",
                                          day: "2-digit",
                                          hour: "2-digit",
                                          minute: "2-digit",
                                        })
                                      : "Loading..."}
                                  </p>
                                </div>
                              </div>
                              {editingCommentId === cmt.id ? (
                                <div className="d-flex flex-column gap-2">
                                  <textarea
                                    className="form-control"
                                    value={editedCommentContent}
                                    onChange={(e) =>
                                      setEditedCommentContent(e.target.value)
                                    }
                                    rows={3}
                                  />

                                  {editedCommentImagePreview && (
                                    <img
                                      src={editedCommentImagePreview}
                                      alt="Preview"
                                      height={150}
                                      className="rounded"
                                    />
                                  )}

                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                      const file = e.target.files[0];
                                      if (file) {
                                        const url = URL.createObjectURL(file);
                                        setEditedCommentImage(file);
                                        setEditedCommentImagePreview(url);
                                      }
                                    }}
                                  />

                                  <div className="d-flex gap-2">
                                    <button
                                      className="btn btn-sm btn-primary"
                                      onClick={() =>
                                        handleUpdateComment(cmt.id)
                                      }
                                    >
                                      Update
                                    </button>
                                    <button
                                      className="btn btn-sm btn-secondary"
                                      onClick={() => {
                                        setEditingCommentId(null);
                                        setEditedCommentContent("");
                                        setEditedCommentImage(null);
                                        setEditedCommentImagePreview(null);
                                      }}
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="d-flex flex-column gap-2 comment-content">
                                  <p className="m-0">{cmt?.content}</p>
                                  {cmt?.imageUrl && (
                                    <div>
                                      <img
                                        src={cmt?.imageUrl}
                                        width="100%"
                                        height="400px"
                                        className="uploads-image"
                                      />
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}

                          <div className="w-100 ms-4">
                            {/* <div className="d-flex flex-column gap-2 comment-content">
                              <p className="m-0">{cmt?.content}</p>
                              {cmt?.imageUrl && (
                                <div>
                                  <img
                                    src={cmt?.imageUrl}
                                    width="100%"
                                    height="400px"
                                    className="uploads-image"
                                  />
                                </div>
                              )}
                            </div> */}
                            <div className="d-flex justify-content-start gap-2 mt-2">
                              <div className="d-flex align-items-center border border-primary rounded-pill px-2 py-1 text-primary gap-2">
                                <img src={LikeComment} />
                                <span className="fw-medium cont">29 Likes</span>
                              </div>

                              <div
                                className={`d-flex align-items-center border border-primary rounded-pill px-3 py-1 text-primary gap-2 cursor-pointer ${
                                  activeReplyIndex === cmt?.id ? "bg-light" : ""
                                }`}
                                onClick={() =>
                                  handleReplyClick(cmt?.id, cmt.thread)
                                }
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="15"
                                  height="15"
                                  viewBox="0 0 15 15"
                                  fill="none"
                                >
                                  <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M7.49991 0.936979C3.63386 0.936979 0.500001 4.07084 0.500001 7.93689C0.499408 8.96824 0.726724 9.98698 1.16569 10.9203L0.514701 14.0961C0.491524 14.2095 0.496825 14.3269 0.53013 14.4377C0.563435 14.5486 0.623705 14.6494 0.705544 14.7313C0.787384 14.8131 0.888239 14.8734 0.999082 14.9067C1.10992 14.94 1.2273 14.9453 1.34069 14.9221L4.51655 14.2711C5.42234 14.6981 6.43453 14.9361 7.49991 14.9361C11.366 14.9361 14.4998 11.8029 14.4998 7.93619C14.4998 4.07084 11.366 0.936279 7.49991 0.936279"
                                    fill="url(#paint0_linear_3990_2409)"
                                  />
                                  <defs>
                                    <linearGradient
                                      id="paint0_linear_3990_2409"
                                      x1="7.49991"
                                      y1="0.936279"
                                      x2="7.49991"
                                      y2="14.9363"
                                      gradientUnits="userSpaceOnUse"
                                    >
                                      <stop stop-color="#0771EF" />
                                      <stop offset="1" stop-color="#15AAFC" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                {cmt.replies.length > 0 ? (
                                  <span className="fw-medium cont">
                                    {cmt.replies.length} replies
                                  </span>
                                ) : (
                                  <span className="fw-medium cont">
                                    Add reply
                                  </span>
                                )}
                              </div>
                            </div>
                            {activeReplyIndex === cmt?.id && (
                              <div>
                                {isUserLoggedIn ? (
                                  <div
                                    className="mt-lg-0 mt-2 py-3"
                                    data-label="Quote"
                                  >
                                    <div className="d-flex align-items-start gap-3">
                                      <Avatar
                                        src={user?.imageUrl}
                                        size="50"
                                        name={user?.firstName}
                                        round={true}
                                      />
                                      <div className="flex-grow-1 position-relative w-100">
                                        <div className="bg-light comennt-bar d-flex align-items-center px-3 py-2 border">
                                          <textarea
                                            className="form-control border-0 bg-transparent shadow-none px-0 py-1"
                                            placeholder="this is reply input"
                                            value={reply}
                                            onChange={(e) =>
                                              setReply(e.target.value)
                                            }
                                            rows={1}
                                            onKeyDown={(e) => {
                                              if (
                                                e.key === "Enter" &&
                                                !e.shiftKey
                                              ) {
                                                if (reply.trim()) {
                                                  handleReplySubmit();
                                                }
                                              }
                                            }}
                                            style={{
                                              resize: "none",
                                              overflow: "hidden",
                                              height: "32px",
                                            }}
                                          />

                                          <button
                                            type="button"
                                            className="btn btn-link p-0 ms-2"
                                          >
                                            <BsEmojiWink
                                              size={18}
                                              className="text-dark"
                                            />
                                          </button>

                                          <label className="btn btn-link p-0 ms-2 m-0">
                                            <IoIosAttach
                                              size={20}
                                              className="text-dark"
                                            />
                                            <input
                                              type="file"
                                              onChange={handleImageChange}
                                              hidden
                                            />
                                          </label>

                                          <button
                                            className="btn btn-primary  send-btn-color  ms-2 pointer:cursor"
                                            onClick={handleReplySubmit}
                                            disabled={
                                              !isUserLoggedIn ||
                                              loadingImageFile
                                            }
                                          >
                                            {loadingImageFile ? (
                                              "uploading...."
                                            ) : (
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="12"
                                                height="13"
                                                viewBox="0 0 12 13"
                                                fill="none"
                                              >
                                                <path
                                                  d="M11.9912 1.30305L10.4919 11.0309C10.4749 11.1441 10.4323 11.252 10.3672 11.3461C10.3022 11.4403 10.2164 11.5183 10.1165 11.5742C10.0166 11.63 9.90517 11.6623 9.79087 11.6684C9.67657 11.6745 9.56239 11.6543 9.4571 11.6094L6.58979 10.411L5.39775 12.1983C5.35726 12.2707 5.29809 12.331 5.22639 12.3729C5.15469 12.4148 5.07308 12.4366 4.99006 12.4363C4.8608 12.4363 4.73684 12.3849 4.64544 12.2935C4.55404 12.2021 4.50269 12.0781 4.50269 11.9488V9.69591C4.50213 9.5293 4.55711 9.36726 4.65894 9.23539L9.74993 2.68875L2.86881 8.8825L0.465076 7.88281C0.331897 7.82731 0.217483 7.73469 0.135474 7.61597C0.0534648 7.49725 0.00732015 7.35745 0.00254079 7.21324C-0.0092386 7.07295 0.0201122 6.93226 0.0870042 6.80839C0.153896 6.68451 0.25543 6.58282 0.379192 6.51573L10.8789 0.535168C11.0012 0.465148 11.1409 0.431093 11.2818 0.436919C11.4227 0.442745 11.559 0.488214 11.6752 0.5681C11.7914 0.647985 11.8827 0.759044 11.9386 0.888506C11.9945 1.01797 12.0127 1.16058 11.9912 1.29994V1.30305Z"
                                                  fill="white"
                                                />
                                              </svg>
                                            )}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="text-center w-100 p-2 bg-light text-danger">
                                    <p>You need to log in to reply.</p>
                                    <button
                                      className="btn btn-primary w-100"
                                      onClick={() => navigate("/login")}
                                    >
                                      Login Now
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {cmt?.replies && cmt.replies.length > 0 && (
                        <div className="mt-3 reply-comment">
                          {[...cmt.replies]
                            .reverse()
                            .map((reply, replyIndex) => {
                              const isNotLast =
                                replyIndex < cmt.replies.length - 1;
                              return (
                                <div
                                  key={replyIndex}
                                  className={`d-flex gap-2 mt-4 flex-column padding-left ${
                                    isNotLast ? "divider-here" : ""
                                  }  pt-0 pb-0 mb-2`}
                                >
                                  <div className="post-sub-section-0 d-flex flex-column align-self-center w-100">
                                    <div className="d-flex gap-2 flex-column">
                                      {reply?.user?.profile_image ? (
                                        <>
                                          <img
                                            src={reply?.user?.profile_image}
                                          />
                                          <h3>{reply?.user?.firstName}</h3>
                                          <p className="white-space">
                                            {reply?.createdAt
                                              ? new Date(
                                                  cmt.createdAt
                                                ).toLocaleString([], {
                                                  year: "numeric",
                                                  month: "2-digit",
                                                  day: "2-digit",
                                                  hour: "2-digit",
                                                  minute: "2-digit",
                                                })
                                              : "Loading..."}
                                          </p>
                                        </>
                                      ) : (
                                        <div className="d-flex flex-row  justify-content-center align-items-center gap-2">
                                          <Avatar
                                            src={user?.imageUrl}
                                            size="40"
                                            name={user?.firstName}
                                            round={true}
                                          />

                                          <div className="d-flex flex-column date-sec">
                                            <div className="d-flex justify-content-between">
                                              <h6 className="mb-0">
                                                {reply?.user?.firstName}
                                              </h6>

                                              {
                                                <div
                                                  className="position-relative"
                                                  ref={menuRefReply}
                                                >
                                                  <BsThreeDotsVertical
                                                    onClick={() =>
                                                      handleReplyMenu(
                                                        reply.replyId
                                                      )
                                                    }
                                                  />
                                                  {isOpenReplyId ===
                                                    reply.replyId && (
                                                    <ul
                                                      className="popup-menu"
                                                      ref={menuRefReply}
                                                      style={{
                                                        position: "absolute",
                                                        top: "100%",
                                                        right: 0,
                                                        background: "#fff",
                                                        boxShadow:
                                                          "0 2px 8px rgba(0,0,0,0.15)",
                                                        borderRadius: "8px",
                                                        listStyle: "none",
                                                        padding: "0.5rem 0",
                                                        margin: "0",
                                                        zIndex: 99,
                                                        width: 150,
                                                      }}
                                                    >
                                                      <li
                                                        style={{
                                                          padding: "8px 16px",
                                                          cursor: "pointer",
                                                        }}
                                                      >
                                                        Report Comment
                                                      </li>
                                                      <li
                                                        style={{
                                                          padding: "8px 16px",
                                                          cursor: "pointer",
                                                        }}
                                                        onClick={() => {
                                                          setEditingReplyId(
                                                            reply.replyId
                                                          );
                                                          setEditedReplyContent(
                                                            reply.content
                                                          );

                                                          setIsOpenReplyId(
                                                            false
                                                          );
                                                        }}
                                                      >
                                                        Edit
                                                      </li>
                                                      <li
                                                        style={{
                                                          padding: "8px 16px",
                                                          cursor: "pointer",
                                                        }}
                                                      >
                                                        Delete
                                                      </li>
                                                    </ul>
                                                  )}
                                                </div>
                                              }
                                            </div>
                                            <p className="white-space">
                                              {reply?.createdAt
                                                ? new Date(
                                                    reply.createdAt
                                                  ).toLocaleString([], {
                                                    year: "numeric",
                                                    month: "2-digit",
                                                    day: "2-digit",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                  })
                                                : "Loading..."}
                                            </p>
                                          </div>
                                        </div>
                                      )}
                                      <div>
                                        <div className="w-100  mt-2">
                                          {editingReplyId === reply.replyId ? (
                                            <div className="d-flex flex-column gap-2">
                                              <textarea
                                                className="form-control"
                                                value={editedReplyContent}
                                                onChange={(e) =>
                                                  setEditedReplyContent(
                                                    e.target.value
                                                  )
                                                }
                                                rows={3}
                                              />
                                              {editedReplyImagePreview ? (
                                                <img
                                                  src={editedReplyImagePreview}
                                                  alt="Preview"
                                                  height="auto"
                                                  width="300px"
                                                  className="rounded"
                                                />
                                              ) : reply.imageUrl ? (
                                                <img
                                                  src={reply.imageUrl}
                                                  alt="Current"
                                                  height="auto"
                                                  className="rounded"
                                                />
                                              ) : null}
                                              <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => {
                                                  const file =
                                                    e.target.files[0];
                                                  if (file) {
                                                    const url =
                                                      URL.createObjectURL(file);
                                                    setEditedReplyImage(file);
                                                    setEditedReplyImagePreview(
                                                      url
                                                    );
                                                  }
                                                }}
                                              />
                                              <div className="d-flex gap-2">
                                                <button
                                                  className="btn btn-sm btn-primary"
                                                  onClick={() =>
                                                    handleUpdateReply(
                                                      reply.replyId,
                                                      cmt.id
                                                    )
                                                  }
                                                >
                                                  Update
                                                </button>
                                                <button
                                                  className="btn btn-sm btn-secondary"
                                                  onClick={() => {
                                                    setEditingReplyId(null);
                                                    setEditedReplyContent("");
                                                    setEditedReplyImage(null);
                                                    setEditedReplyImagePreview(
                                                      null
                                                    );
                                                  }}
                                                >
                                                  Cancel
                                                </button>
                                              </div>
                                            </div>
                                          ) : (
                                            <p>{reply.content}</p>
                                          )}
                                        </div>
                                        <div className="mt-3">
                                          {" "}
                                          {reply.imageUrl && (
                                            <img
                                              className="reply-image"
                                              src={reply.imageUrl}
                                              alt="no-image"
                                            />
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

              {comments.length > commentsPerPage && (
                <ReactPaginate
                  previousLabel={<FaAngleLeft />}
                  nextLabel={<FaAngleRight />}
                  breakLabel={"..."}
                  pageCount={Math.ceil(comments.length / commentsPerPage)}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={3}
                  onPageChange={handlePageClick}
                  containerClassName={"pagination"}
                  pageClassName={"page-item"}
                  pageLinkClassName={"page-link"}
                  previousClassName={"page-item"}
                  previousLinkClassName={"page-link"}
                  nextClassName={"page-item"}
                  nextLinkClassName={"page-link"}
                  breakClassName={"page-item"}
                  breakLinkClassName={"page-link"}
                  activeClassName={"active"}
                />
              )}
            </div>
          </div>
        </div>
        {/* <UpcomingEvents /> */}
      </div>
    </>
  );
}
