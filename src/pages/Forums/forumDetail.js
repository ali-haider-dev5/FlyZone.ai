import React, { useState, useEffect } from "react";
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
import CommentSvg from "../../assets/images/comment-svg.svg";
import { useSelector } from "react-redux";
import threadImg from "../../assets/images/thread.jpg";
import { BsEmojiWink } from "react-icons/bs";
import { BsThreeDots } from "react-icons/bs";
import { BsThreeDotsVertical } from "react-icons/bs";

export default function ForumDetail() {
  const {
    joinThread,
    leaveThread,
    postComment,
    onThreadComments,
    onThreadUpdate,
    onUserJoined,
    onUserLeft,
    isConnected,
  } = useSocket();
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");
  // const user = JSON.parse(localStorage.getItem("user"));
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
  const [activeUsers, setActiveUsers] = useState(new Set());
  const commentsPerPage = 5;
  const [showInput, setShowInput] = useState(false);
  const userData = useSelector((state) => state.user?.user);
  const [activeMenuId, setActiveMenuId] = useState(null); // for the dropdown menu

  // Toggle menu for specific comment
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
  // const handleGetComments = async () => {
  //   if (id) {
  //     try {
  //       const response = await GetAllComments(id);
  //       if (response?.data) {
  //         setNewComments(response?.data.threadComments);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching comments:", error);
  //     }
  //   }
  // };
  const threadId = comments?.id;
  useEffect(() => {
    handleGetAllComments();
    // handleGetComments();
  }, [id]);

  const handleReplySubmit = () => {
    if (reply.trim()) {
      const threadId = threadIds; // make sure threadIds is correctly defined
      const content = reply;
      const isReply = true;
      const commentId = activeReplyIndex;
      const imageUrl = null;

      setReply("");
      setShowReplyInput(false);

      console.log(
        { threadId, content, isReply, commentId, imageUrl },
        "newReply"
      );

      postComment(threadId, content, isReply, commentId, imageUrl);
    }
  };

  const handleDeleteComment = async (id) => {
    try {
      const response = await DeleteComments(id).unwrap();

      if (response.success) {
        toast.success(response.message || "Comment deleted successfully");
      } else {
        toast.error(response.message || "Failed to delete comment");
      }
    } catch (error) {
      console.error("Error deleting comment:", error);

      const msg =
        error?.data?.message ||
        error?.message ||
        "An unexpected error occurred. Please try again.";

      toast.error(msg);
    }
  };

  const GetThreadData = async () => {
    try {
      const response = await GetThreadById(id);
      setThread(response?.data?.data || []);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };
  useEffect(() => {
    GetThreadData();
  }, [id, GetThreadById]);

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
          const fullUrl = `http://10.229.220.27${uploadRes.data.url}`;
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
      // setActiveUsers(prev => new Set(prev).add(userId));
    };

    const handleUserLeft = ({ userId }) => {
      // setActiveUsers(prev => {
      //   const updated = new Set(prev);
      //   updated.delete(userId);
      //   return updated;
      // });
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
  }, [threadId, isConnected]);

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
  console.log(newComments, "comments");

  return (
    <>
      <ToastContainer />
      <div className="container layout-space ">
        <div className="page-details">
          <div className="main-forum-detail1 ">
            <div className="forum-detail-head d-flex flex-column flex-lg-row justify-content-between">
              <div className="detail-head d-flex align-items-center">
                <p>Event Forum &gt; {comments?.title}</p>
              </div>
              <div className="d-flex flex-column flex-lg-row flex-md-row flex-sm-row  gap-lg-5  gap-md-5 gap-sm-5 gap-2"></div>
            </div>
            <div className="forum-post d-flex flex-column  ">
              <div>
                <div className="thread-section">
                  <Avatar
                    src={user?.imageUrl}
                    size="67"
                    name={user?.firstName}
                    round={true}
                  />
                  <div className=" date-sec d-flex flex-column ">
                    <div className="d-flex justify-content-between align-items-center w-100">
                      <h5 className="mb-0">{comments?.title}</h5>
                      <div>

                      <BsThreeDots />
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <p>
                        {comments?.createdDate
                          ? new Date(comments.createdDate).toLocaleString([], {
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
                </div>

                <div className="post-section-0  d-flex flex-column flex-lg-row gap-2 mt-2">
                  {/* <div className="post-section-img ">
                                    <img src={ForumImg} alt="forum" />
                                </div> */}
                  <div className="post-sub-section-0 d-flex flex-column align-self-start">
                    <div className="d-flex gap-2">
                      {thread?.user?.profile_image ? (
                        <>
                          <img src={thread?.user?.profile_image} />
                          <h3>{comments?.user?.firstName}</h3>
                        </>
                      ) : (
                        <div className="d-flex flex-column justify-content-center align-items-center">
                          {/* <h6 className="mb-0">{comments?.user?.firstName}</h6> */}
                          {/* <p>
                          {comments?.createdDate
                            ? new Date(comments.createdDate).toLocaleString(
                                [],
                                {
                                  year: "numeric",
                                  month: "2-digit",
                                  day: "2-digit",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )
                            : "Loading..."}
                        </p> */}
                        </div>
                      )}

                      <div className="dec-forum">
                        <p>{comments?.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="">
                <img
                  src={comment?.user?.imageUrl}
                  width="250"
                  alt="thread image"
                />
              </div>
            </div>
            <div>
              <div className="d-flex align-items-center gap-3">
                <div className="d-flex align-items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="18"
                    viewBox="0 0 21 18"
                    fill="none"
                  >
                    <path
                      d="M1.5 9.35503C1.5 8.32959 2.33101 7.49835 3.35612 7.49835C4.89378 7.49835 6.14031 8.74521 6.14031 10.2834V13.9967C6.14031 15.5349 4.89378 16.7818 3.35612 16.7818C2.33101 16.7818 1.5 15.9505 1.5 14.9251V9.35503Z"
                      stroke="url(#paint0_linear_3990_2371)"
                      stroke-width="1.69091"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M14.0172 4.99767L13.7701 5.79612C13.5675 6.45039 13.4663 6.77752 13.5442 7.03588C13.6072 7.24485 13.7455 7.42504 13.9339 7.54359C14.1669 7.69008 14.5193 7.69008 15.224 7.69008H15.599C17.9842 7.69008 19.1768 7.69008 19.7401 8.39636C19.8044 8.47704 19.8617 8.56291 19.9112 8.65296C20.3445 9.44056 19.8519 10.5017 18.8666 12.6238C17.9624 14.5713 17.5102 15.545 16.6708 16.1182C16.5896 16.1736 16.5061 16.226 16.4205 16.275C15.5367 16.7818 14.4418 16.7818 12.2517 16.7818H11.7768C9.12352 16.7818 7.79693 16.7818 6.97269 15.9829C6.14844 15.184 6.14844 13.8983 6.14844 11.3268V10.4229C6.14844 9.07155 6.14844 8.3959 6.38819 7.77744C6.62795 7.15898 7.08703 6.65047 8.0052 5.63346L11.8023 1.42756C11.8975 1.32208 11.9451 1.26933 11.9872 1.23278C12.379 0.891645 12.9838 0.930041 13.3264 1.31782C13.3632 1.35936 13.4033 1.41767 13.4835 1.5343C13.6089 1.71673 13.6717 1.80794 13.7264 1.89831C14.2159 2.70734 14.364 3.66838 14.1398 4.58075C14.1147 4.68265 14.0822 4.78772 14.0172 4.99767Z"
                      stroke="url(#paint1_linear_3990_2371)"
                      stroke-width="1.69091"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_3990_2371"
                        x1="3.82015"
                        y1="7.49835"
                        x2="3.82015"
                        y2="16.7818"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#0771EF" />
                        <stop offset="1" stop-color="#15AAFC" />
                      </linearGradient>
                      <linearGradient
                        id="paint1_linear_3990_2371"
                        x1="13.1089"
                        y1="1"
                        x2="13.1089"
                        y2="16.7818"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#0771EF" />
                        <stop offset="1" stop-color="#15AAFC" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="fw-semibold text-dark">910</span>
                </div>
                {/* Comments */}
                <div
                  className="d-flex align-items-center gap-2"
                  onClick={() => {
                    if (!isUserLoggedIn) {
                      toast.warning("You need to log in to comment.");
                      navigate("/login");
                    } else {
                      setShowInput((prev) => !prev);
                    }
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M0.901913 8.87626C0.901913 13.0452 4.43527 16.4253 8.79275 16.4253C9.30511 16.426 9.81604 16.3785 10.3193 16.2841C10.6816 16.216 10.8627 16.182 10.9891 16.2013C11.1156 16.2206 11.2948 16.3159 11.6532 16.5065C12.667 17.0457 13.8492 17.2361 14.9862 17.0246C14.5541 16.4931 14.2589 15.8554 14.1287 15.1717C14.0498 14.7535 14.2453 14.3473 14.5382 14.0499C15.8682 12.6992 16.6836 10.8793 16.6836 8.87626C16.6836 4.70739 13.1502 1.32727 8.79275 1.32727C4.43527 1.32727 0.901913 4.70739 0.901913 8.87626Z"
                      stroke="url(#paint0_linear_3990_2378)"
                      stroke-width="1.69091"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M8.80034 9.2182H8.79324M5.64755 9.2182H5.64045M11.9531 9.2182H11.946"
                      stroke="url(#paint1_linear_3990_2378)"
                      stroke-width="2.25455"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_3990_2378"
                        x1="8.79275"
                        y1="1.32727"
                        x2="8.79275"
                        y2="17.1091"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#0771EF" />
                        <stop offset="1" stop-color="#15AAFC" />
                      </linearGradient>
                      <linearGradient
                        id="paint1_linear_3990_2378"
                        x1="8.79679"
                        y1="9.2182"
                        x2="8.79679"
                        y2="10.2182"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#0771EF" />
                        <stop offset="1" stop-color="#15AAFC" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="fw-semibold text-dark">
                    {paginatedComments.length}
                  </span>
                </div>
              </div>

              {/* Input field and send button */}
              {showInput && isUserLoggedIn && (
                <>
                  <div className="mt-lg-0 mt-2 py-3" data-label="Quote">
                    <div className="d-flex align-items-start gap-3">
                      <Avatar
                        src={user?.imageUrl}
                        size="67"
                        name={user?.firstName}
                        round={true}
                      />
                      {/* Input area */}
                      <div className="flex-grow-1 position-relative w-100">
                        <div className="bg-light comennt-bar d-flex align-items-center px-3 py-2 border">
                          <textarea
                            className="form-control border-0 bg-transparent shadow-none px-0 py-1"
                            placeholder="Type something..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyDown={handleKeyDown}
                            style={{
                              resize: "none",
                              overflow: "hidden",
                              height: "40px",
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
                                  src={user?.imageUrl}
                                  size="40"
                                  name={user?.firstName}
                                  round={true}
                                />
                                <div className="d-flex flex-column date-sec">
                                  <h6 className="mb-0">
                                    {cmt?.user?.firstName}
                                  </h6>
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
                            </div>
                          )}

                          <div className="w-100 ms-4">
                            <div className="d-flex flex-column gap-2 comment-content ms-5">
                              <p className="m-0">{cmt?.content}</p>
                              <div>
                                <img src={cmt?.imageUrl} width="300px" />
                              </div>
                            </div>
                            <div className="d-flex justify-content-start gap-2 mt-2">
                              {/* Like Button */}
                              <div className="d-flex align-items-center border border-primary rounded-pill px-2 py-1 text-primary gap-2">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="15"
                                  viewBox="0 0 16 15"
                                  fill="none"
                                >
                                  <path
                                    d="M15.5 7.23628C15.5 6.86498 15.3563 6.50888 15.1006 6.24633C14.8449 5.98378 14.498 5.83628 14.1364 5.83628H9.82727L10.4818 2.63728C10.4955 2.56728 10.5023 2.49028 10.5023 2.41328C10.5023 2.12628 10.3864 1.86028 10.2023 1.67128L9.47955 0.936279L4.99318 5.54228C4.74091 5.80128 4.59091 6.15128 4.59091 6.53628V13.5363C4.59091 13.9076 4.73458 14.2637 4.99031 14.5262C5.24604 14.7888 5.59289 14.9363 5.95455 14.9363H12.0909C12.6568 14.9363 13.1409 14.5863 13.3455 14.0823L15.4045 9.14728C15.4659 8.98628 15.5 8.81828 15.5 8.63628V7.23628ZM0.5 14.9363H3.22727V6.53628H0.5V14.9363Z"
                                    fill="url(#paint0_linear_3990_2418)"
                                  />
                                  <defs>
                                    <linearGradient
                                      id="paint0_linear_3990_2418"
                                      x1="8"
                                      y1="0.936279"
                                      x2="8"
                                      y2="14.9363"
                                      gradientUnits="userSpaceOnUse"
                                    >
                                      <stop stop-color="#0771EF" />
                                      <stop offset="1" stop-color="#15AAFC" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <span className="fw-medium cont">29 Likes</span>
                              </div>

                              {/* Reply Button */}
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
                          </div>
                        </div>
                        {(cmt.user.id === user.id || user.role === "admin") && (
                          <div
                            className="delete-comment"
                            onClick={() => toggleMenu(cmt.id)}
                          >
                            <BsThreeDotsVertical />
                          </div>
                        )}
                        {activeMenuId === cmt.id && (
                          <ul
                            className="dropdown-menu show position-absolute"
                            style={{ right: 0, top: "30px" }}
                          >
                            <li>
                              <button className="dropdown-item"> Edit</button>
                            </li>
                            <li>
                              <button className="dropdown-item">Delete</button>
                            </li>
                            <li>
                              <button className="dropdown-item"> Report</button>
                            </li>
                          </ul>
                        )}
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
                                {/* Input area */}
                                <div className="flex-grow-1 position-relative w-100">
                                  <div className="bg-light comennt-bar d-flex align-items-center px-3 py-2 border">
                                    <textarea
                                      className="form-control border-0 bg-transparent shadow-none px-0 py-1"
                                      placeholder="Type something..."
                                      value={reply}
                                      onChange={(e) => setReply(e.target.value)}
                                      rows={1}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter" && !e.shiftKey) {
                                          if (reply.trim()) {
                                            handleReplySubmit();
                                          }
                                        }
                                      }}
                                      style={{
                                        resize: "none",
                                        overflow: "hidden",
                                        height: "40px",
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
                                      disabled={!isUserLoggedIn}
                                    >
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

                      {cmt?.replies && cmt.replies.length > 0 && (
                        <div className="mt-3 reply-comment">
                          {cmt.replies.map((reply, replyIndex) => {
                            const isNotLast =
                              replyIndex < cmt.replies.length - 1;
                            return (
                              <div
                                key={replyIndex}
                                className={`d-flex gap-2 mt-4 flex-column ${
                                  isNotLast ? "divider-here" : ""
                                } p-3 pt-0 pb-0 mb-2`}
                              >
                                <div className="post-sub-section-0 d-flex flex-column align-self-center w-100">
                                  <div className="d-flex gap-2 flex-column">
                                    {reply?.user?.profile_image ? (
                                      <>
                                        <img src={reply?.user?.profile_image} />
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
                                          <h6 className="mb-0">
                                            {reply?.user?.firstName}
                                          </h6>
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
                                    {/* {reply?.user?.profile_image ? (
                                    <img src={reply?.user?.profile_image} />
                                  ) : (
                                    <button className="chatbot-img">
                                      <img src={ChatBot_Image} />
                                    </button>
                                  )} */}

                                    <div>
                                      {/* <div className="d-flex flex-column">
                                      <h1 className="m-0">
                                        {reply.user?.firstName}
                                      </h1>
                                      <p className="mb-2">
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
                                    </div> */}
                                      <div className="w-100 ms-5 mt-2 comment-reply">
                                        <p>{reply.content}</p>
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

// import React, { useState, useEffect } from "react";
// import { useSocket } from "./socket";
// import {
//   useGetByIdThreadsMutation,
//   useCreateCommentMutation,
//   useGetOneThreadCommentsMutation,
//   useGetThreadRepliesCommentsMutation,
//   useCommentDeleteMutation,
// } from "../../features/forum/api";
// import { useParams, useNavigate } from "react-router-dom";

// const Thread = () => {
//   const {
//     joinThread,
//     leaveThread,
//     postComment,
//     onThreadComments,
//     onThreadUpdate,
//     onUserJoined,
//     onUserLeft,
//     isConnected
//   } = useSocket();

//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState("");
//   const [firstComment,setFirstComment]=useState('');
//   const [parentCommentId, setParentCommentId] = useState(null);
//     const [GetComments] = useGetOneThreadCommentsMutation();
//   const [activeUsers, setActiveUsers] = useState(new Set());
//   const [imageUrl, setImageUrl] = useState("https://api.flyzone.ai/uploads/images/1745313900510-Chub-Cay-Invitational.e00dfdc469e565cb5bd7.png")
//   const [isReply, setIsReply] = useState(true)
//   const [commentId, setCommentId] = useState("")
//    const { id } = useParams();
//    const handleGetAllComments = async () => {
//     if (id) {
//       try {
//         const response = await GetComments(id);
//         if (response?.data) {
//           setFirstComment(response?.data);
//         }
//       } catch (error) {
//         console.error("Error fetching comments:", error);
//       }
//     }
//   };
//      useEffect(() => {
//     handleGetAllComments();
// //     // handleGetComments();
//   }, [id]);
//   const threadId = firstComment?.id;
//   console.log(threadId,"threadId")
//   useEffect(() => {
//     if (!threadId || !isConnected) return;

//     // Join the thread when component mounts
//     joinThread(threadId);

//     // Set up all event listeners
//     const handleThreadComments = ({ threadId: receivedThreadId, comments }) => {
//       if (receivedThreadId === threadId) {
//         setComments(comments.comments);
//       }
//     };

//     const handleThreadUpdate = ({ threadId: receivedThreadId, comments }) => {
//       if (receivedThreadId === threadId) {
//         setComments(comments.comments);
//       }
//     };

//     const handleUserJoined = ({ userId }) => {
//       // setActiveUsers(prev => new Set(prev).add(userId));
//     };

//     const handleUserLeft = ({ userId }) => {
//       // setActiveUsers(prev => {
//       //   const updated = new Set(prev);
//       //   updated.delete(userId);
//       //   return updated;
//       // });
//     };

//     // Get cleanup functions for all listeners
//     const cleanups = [
//       onThreadComments(handleThreadComments),
//       onThreadUpdate(handleThreadUpdate),
//       onUserJoined(handleUserJoined),
//       onUserLeft(handleUserLeft)
//     ];

//     // Cleanup when component unmounts
//     return () => {
//       leaveThread(threadId);
//       cleanups.forEach(cleanup => cleanup());
//     };
//   }, [threadId, isConnected]);

//   console.log(parentCommentId,"firstComment")
//   const handleSubmit = (e) => {
//          e.preventDefault();
//       //   const newReply = {
//       //   threadId:null,
//       //   content: newComment,
//       //   isReply: true,
//       //   commentId:"682339e54481cf345c9f6b6f" ,
//       //   imageUrl:null
//       // };
//       // console.log(newReply,"newReply")
//     if (newComment.trim() && isConnected) {
// //       postComment(threadId, {
// //   content: newComment,
// //   isReply: true,
// //   commentId: "682339e54481cf345c9f6b6f",
// //   imageUrl: null
// // });
// postComment(
//   threadId,
//   newComment,
//   true, // isReply
//   "682339e54481cf345c9f6b6f", // commentId
//   null // imageUrl
// );

//       setNewComment("");
//     }
//   };

//   console.log(comments,"comments")
//   return (
//     <div className="thread-container">
//       <h2>Thread: {threadId}</h2>

//       <div className="active-users">
//         <h3>Active Users: {activeUsers.size}</h3>
//         <ul>
//           {Array.from(activeUsers).map(userId => (
//             <li key={userId}>{userId}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="comments-section">
//         <h3>Comments</h3>
//         <ul className="comments-list">
//         {comments.map((comment) => (
//           <li key={comment.id} className="comment">
//             <div className="comment-header">
//               <img
//                 src={comment.user.imageUrl}
//                 alt={comment.user.firstName}
//                 className="user-avatar"
//               />
//               <span className="user-name">
//                 {comment.user.firstName} {comment.user.lastName}
//               </span>
//             </div>
//             <p className="comment-content">{comment.content}</p>

//             <button
//               className="reply-button"
//               onClick={() => setParentCommentId(comment.id)}
//             >
//               Reply
//             </button>

//             {comment.replies?.length > 0 && (
//               <div className="replies">
//                 {comment.replies.map((reply) => (
//                   <div key={reply.replyId} className="reply">
//                     <div className="reply-header">
//                       <img
//                         src={reply.user.imageUrl}
//                         alt={reply.user.firstName}
//                         className="user-avatar"
//                       />
//                       <span className="user-name">
//                         {reply.user.firstName} {reply.user.lastName}
//                       </span>
//                     </div>
//                     <p className="reply-content">{reply.content}</p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </li>
//         ))}
//       </ul>

//       </div>

//       <form onSubmit={handleSubmit} className="comment-form">
//         <textarea
//           value={newComment}
//           onChange={(e) => setNewComment(e.target.value)}
//           placeholder="Write your comment..."
//           required
//         />
//         <button type="submit" disabled={!isConnected}>
//           {isConnected ? "Post Comment" : "Connecting..."}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Thread;
