import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { uploadImageToServer } from "../../utils/common";
import axios from "axios";
import { useSelector } from "react-redux";
import Avatar from "react-avatar";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useSocket } from "./socket";
import { useGetOneThreadCommentsMutation } from "../../features/forum/api";
import { getTokenFromLocalStorage } from "../../utils/helpers";
import "../../assets/css/forumDetails.css";
import "../../assets/css/forumTable.css";
import commentIcon from "../../assets/icons/comment-icon.svg";
import CommentSection from "./commentSection";
import CommentInput from "./component/commonInput";
import EditableCommentBox from "./component/editableCommentBox";
import useForumSocketEvents from "./hooks/useForumSocketEvents";
import CommentActionMenu from "./component/commentActionMenu";
import LikedButton from "./component/likePost";
import { Description, StatsRow } from "./ThreadDetail/style";
import { AiOutlineLike } from "react-icons/ai";
import { FaRegCommentDots } from "react-icons/fa6";
import { UserInfo, UserInfoTime } from "./ThreadDetail/style.js";

export default function ForumDetail({ id }) {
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
    deleteComment,
    likeComment,
  } = useSocket();
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");
  const [editedReplyImage, setEditedReplyImage] = useState(null);
  const [editedReplyImagePreview, setEditedReplyImagePreview] = useState(null);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [uploadImageUrl, setUploadImageUrl] = useState("");
  const [newComment, setNewComment] = useState("");
  const [setImagePreview] = useState(null);
  const [setImage] = useState(null);
  const [loadingImageFile, setLoadingImageFile] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComments, setNewComments] = useState([]);
  const [reply, setReply] = useState("");
  const [GetComments, { isLoading: isCommentsLoading }] =
    useGetOneThreadCommentsMutation();
  const [activeReplyIndex, setActiveReplyIndex] = useState(null);
  const [threadIds, setThreadIds] = useState(null);
  const [currentPage] = useState(0);
  const [editingReplyId, setEditingReplyId] = useState(null);
  const [isOpenId, setIsOpenId] = useState(false);
  const [isOpenReplyId, setIsOpenReplyId] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editedCommentContent, setEditedCommentContent] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [editedCommentImage, setEditedCommentImage] = useState(null);
  const [replyImage, setReplyImage] = useState(null);
  const [replyImagePreview, setReplyImagePreview] = useState(null);
  const [replyImageUrl, setReplyImageUrl] = useState("");
  const [loadingReplyImage, setLoadingReplyImage] = useState(false);
  const [setIsUpdatingComment] = useState(false);
  const [editedCommentImagePreview, setEditedCommentImagePreview] =
    useState(null);
  const menuRef = useRef();
  const menuRefReply = useRef();
  const [editedReplyContent, setEditedReplyContent] = useState("");
  const commentsPerPage = 5;
  const [showInput, setShowInput] = useState(false);
  const userData = useSelector((state) => state.user?.user);
  const [showReplyInput, setShowReplyInput] = useState(false);
  // const [setActiveMenuId] = useState(null);

  // const toggleMenu = (id) => {
  //   setActiveMenuId((prev) => (prev === id ? null : id));
  // };
  const [user, setUser] = useState(userData);
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, [userData]);

  // const handlePageClick = ({ selected }) => {
  //   setCurrentPage(selected);
  // };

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

      const uploadedUrl = await uploadImageToServer(renamedFile, token);
      if (uploadedUrl) {
        setUploadImageUrl(uploadedUrl);
      }

      setLoadingImageFile(false);
    }
  };

  const handleReplyImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const cleanedName = file.name.replace(/\s+/g, "_");
      const renamedFile = new File([file], cleanedName, { type: file.type });
      const fileURL = URL.createObjectURL(renamedFile);

      setReplyImage(renamedFile);
      setReplyImagePreview(fileURL);
      setLoadingReplyImage(true);

      const uploadedUrl = await uploadImageToServer(renamedFile, token);
      if (uploadedUrl) {
        setReplyImageUrl(uploadedUrl);
      }

      setLoadingReplyImage(false);
    }
  };

  const handleReplySubmit = () => {
    const threadId = threadIds;
    const content = reply;
    const isReply = true;
    const commentId = activeReplyIndex;
    const imageUrl = replyImageUrl ? replyImageUrl : null;
    postComment(threadId, content, isReply, commentId, imageUrl);
    setReply("");
    setShowReplyInput(false);
    setReplyImage(null);
    setReplyImagePreview(null);
    setReplyImageUrl("");
  };

  useForumSocketEvents({
    threadId,
    isConnected,
    joinThread,
    leaveThread,
    onThreadComments,
    onThreadUpdate,
    onUserJoined,
    onUserLeft,
    setCommentsFromSocket: setNewComments,
    refreshTrigger,
  });

  const handleSubmit = (e) => {
    if (newComment.trim()) {
      const imageUrl = uploadImageUrl ? uploadImageUrl : null;
      postComment(threadId, newComment, false, null, imageUrl);
      setUploadImageUrl("");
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
      setIsUpdatingComment(true);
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
    } finally {
      setIsUpdatingComment(false);
    }
  };

  if (!id || isCommentsLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden"></span>
        </div>
      </div>
    );
  }

  return (
    <>
      <ToastContainer />
      <div>
        <div className="page-details">
          <CommentSection comments={comments} user={user} />

          <div>
            <StatsRow>
              <span>
                <LikedButton
                  commentId={comments?.id}
                  isLiked={comments?.likes}
                  initialCount={comments?.likes?.length || 0}
                  onLikeToggle={(id, liked) => {
                    if (liked) {
                      likeComment(id, null);
                    }
                    setRefreshTrigger((prev) => !prev);
                  }}
                />
              </span>

              <span
                className=" d-flex align-items-center gap-2 cursor-pointer"
                onClick={() => {
                  if (!isUserLoggedIn) {
                    toast.warning("You need to log in to comment.");
                    navigate("/login");
                  } else {
                    setShowInput((prev) => !prev);
                  }
                }}
              >
                <FaRegCommentDots size={22} color="#0771EF" />
                <span className="fw-semibold text-primary">
                  {paginatedComments.length}
                </span>
              </span>
            </StatsRow>
            {showInput && isUserLoggedIn && (
              <CommentInput
                user={user}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={handleKeyDown}
                onSubmit={handleSubmit}
                isLoading={loadingImageFile}
                imageHandler={handleImageChange}
              />
            )}
          </div>

          <div className="post-section-0">
            <div>
              {paginatedComments.length > 0 &&
                paginatedComments.map((cmt, index) => (
                  <div key={index}>
                    <div className=" forum-post d-flex gap-2 flex-column">
                      <div className=" post-sub-section-0 box-shadow-added1 d-flex flex-column  w-100">
                        <div className=" d-flex flex-column  gap-2 align-items-start mt-4 ">
                          {cmt?.user?.profile_image ? (
                            <>
                              <img
                                src={cmt?.user?.profile_image}
                                alt="profile"
                              />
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
                            <div className=" d-flex flex-row w-100 gap-2">
                              <div className="avatar-wrapper">
                                <Avatar
                                  src={cmt?.user?.profile_image}
                                  size="40"
                                  name={user?.firstName}
                                  round={true}
                                />
                              </div>
                              <div className=" d-flex gap-2 justify-content-center align-items-center w-100">
                                <div className="d-flex flex-column date-sec">
                                  <div
                                    className="position-relative"
                                    ref={menuRef}
                                  >
                                    <UserInfo className="mb-0">
                                      {cmt?.user?.firstName}
                                    </UserInfo>
                                    {(cmt.user.id === user.id ||
                                      user.role === "admin") && (
                                      <div
                                        className="delete-comment"
                                        onClick={() =>
                                          setIsOpenId((prev) =>
                                            prev === cmt.id ? null : cmt.id
                                          )
                                        }
                                      >
                                        <BsThreeDotsVertical />
                                      </div>
                                    )}
                                    <CommentActionMenu
                                      isOpen={isOpenId === cmt.id}
                                      menuRef={menuRef}
                                      onEdit={() => {
                                        setEditingCommentId(cmt.id);
                                        setEditedCommentContent(cmt.content);
                                        setEditedCommentImagePreview(
                                          cmt.imageUrl || null
                                        );
                                        setIsOpenId(false);
                                      }}
                                      onDelete={() => {
                                        deleteComment(cmt.id, null);
                                        setRefreshTrigger((prev) => !prev);
                                        setIsOpenId(false);
                                      }}
                                      onReport={() => {
                                        setIsOpenId(false);
                                      }}
                                    />
                                  </div>
                                  <UserInfoTime>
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
                                  </UserInfoTime>

                                  {editingCommentId === cmt.id ? (
                                    <EditableCommentBox
                                      value={editedCommentContent}
                                      onChange={setEditedCommentContent}
                                      imagePreview={editedCommentImagePreview}
                                      onImageChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                          const url = URL.createObjectURL(file);
                                          setEditedCommentImage(file);
                                          setEditedCommentImagePreview(url);
                                        }
                                      }}
                                      onUpdate={() =>
                                        handleUpdateComment(cmt.id)
                                      }
                                      onCancel={() => {
                                        setEditingCommentId(null);
                                        setEditedCommentContent("");
                                        setEditedCommentImage(null);
                                        setEditedCommentImagePreview(null);
                                      }}
                                    />
                                  ) : (
                                    <Description className="d-flex flex-column gap-2 comment-content">
                                      <p className="m-0">{cmt?.content}</p>
                                      {cmt?.imageUrl && (
                                        <div>
                                          <img
                                            src={cmt?.imageUrl}
                                            width="100%"
                                            height="400px"
                                            className="uploads-image"
                                            alt="cmt"
                                          />
                                        </div>
                                      )}
                                    </Description>
                                  )}
                                  <div className="w-100">
                                    <div className=" d-flex justify-content-start gap-2 mt-2">
                                      {cmt.user.id === user.id &&
                                        !cmt.isLikedByCurrentUser && (
                                          <LikedButton
                                            commentId={cmt.id}
                                            isLiked={false}
                                            initialCount={cmt.likes.length}
                                            onLikeToggle={(id, liked) => {
                                              if (liked) {
                                                likeComment(id, null);
                                                setRefreshTrigger(
                                                  (prev) => !prev
                                                );
                                              }
                                            }}
                                          />
                                        )}

                                      <div
                                        className={`d-flex align-items-center border border-primary rounded-pill px-3 py-1 text-primary gap-2 cursor-pointer ${
                                          activeReplyIndex === cmt?.id
                                            ? "bg-light"
                                            : ""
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
                                              <stop
                                                offset="1"
                                                stop-color="#15AAFC"
                                              />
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
                                            <CommentInput
                                              user={user}
                                              value={reply}
                                              onChange={(e) =>
                                                setReply(e.target.value)
                                              }
                                              onKeyDown={(e) => {
                                                if (
                                                  e.key === "Enter" &&
                                                  !e.shiftKey &&
                                                  reply.trim()
                                                ) {
                                                  handleReplySubmit();
                                                }
                                              }}
                                              onSubmit={handleReplySubmit}
                                              isLoading={loadingReplyImage}
                                              imageHandler={
                                                handleReplyImageUpload
                                              }
                                              placeholder="Add reply here"
                                            />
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
                                  {cmt?.replies && cmt.replies.length > 0 && (
                                    <div className=" mt-3 reply-comment">
                                      {[...cmt.replies]
                                        .reverse()
                                        .map((reply, replyIndex) => {
                                          const isNotLast =
                                            replyIndex < cmt.replies.length - 1;
                                          return (
                                            <div
                                              key={replyIndex}
                                              className={`d-flex gap-2   flex-column ${
                                                isNotLast ? "divider-here" : ""
                                              }  pt-0 pb-0 mb-2`}
                                            >
                                              <div className="post-sub-section-0 d-flex flex-column align-self-center w-100">
                                                <div className="d-flex gap-2 flex-column">
                                                  {reply?.user
                                                    ?.profile_image ? (
                                                    <>
                                                      <img
                                                        src={
                                                          reply?.user
                                                            ?.profile_image
                                                        }
                                                        alt="profile"
                                                      />
                                                      <h3>
                                                        {reply?.user?.firstName}
                                                      </h3>
                                                      <p className="white-space">
                                                        {reply?.createdAt
                                                          ? new Date(
                                                              cmt.createdAt
                                                            ).toLocaleString(
                                                              [],
                                                              {
                                                                year: "numeric",
                                                                month:
                                                                  "2-digit",
                                                                day: "2-digit",
                                                                hour: "2-digit",
                                                                minute:
                                                                  "2-digit",
                                                              }
                                                            )
                                                          : "Loading..."}
                                                      </p>
                                                    </>
                                                  ) : (
                                                    <div className="d-flex flex-row  justify-content-center align-items-center gap-2">
                                                      <div className="avatar-wrapper">
                                                        <Avatar
                                                          src={
                                                            reply.user?.imageUrl
                                                          }
                                                          size="40"
                                                          name={user?.firstName}
                                                          round={true}
                                                        />
                                                      </div>

                                                      <div className="d-flex flex-column date-sec">
                                                        <div className="d-flex justify-content-between">
                                                          <h6 className="mb-0">
                                                            {
                                                              reply?.user
                                                                ?.firstName
                                                            }
                                                          </h6>

                                                          {
                                                            <div
                                                              className="position-relative"
                                                              ref={menuRefReply}
                                                            >
                                                              <BsThreeDotsVertical
                                                                onClick={() =>
                                                                  setIsOpenReplyId(
                                                                    (prev) =>
                                                                      prev ===
                                                                      reply.replyId
                                                                        ? null
                                                                        : reply.replyId
                                                                  )
                                                                }
                                                              />
                                                              <CommentActionMenu
                                                                isOpen={
                                                                  isOpenReplyId ===
                                                                  reply.replyId
                                                                }
                                                                menuRef={
                                                                  menuRefReply
                                                                }
                                                                onEdit={() => {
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
                                                                onDelete={() => {
                                                                  deleteComment(
                                                                    cmt.id,
                                                                    reply.replyId
                                                                  );
                                                                  setRefreshTrigger(
                                                                    (prev) =>
                                                                      !prev
                                                                  );
                                                                  setIsOpenReplyId(
                                                                    false
                                                                  );
                                                                }}
                                                                onReport={() => {
                                                                  setIsOpenReplyId(
                                                                    false
                                                                  );
                                                                }}
                                                              />
                                                            </div>
                                                          }
                                                        </div>
                                                        <p className="white-space">
                                                          {reply?.createdAt
                                                            ? new Date(
                                                                reply.createdAt
                                                              ).toLocaleString(
                                                                [],
                                                                {
                                                                  year: "numeric",
                                                                  month:
                                                                    "2-digit",
                                                                  day: "2-digit",
                                                                  hour: "2-digit",
                                                                  minute:
                                                                    "2-digit",
                                                                }
                                                              )
                                                            : "Loading..."}
                                                        </p>
                                                      </div>
                                                    </div>
                                                  )}
                                                  <div>
                                                    <div className="w-100  mt-2">
                                                      {editingReplyId ===
                                                      reply.replyId ? (
                                                        <EditableCommentBox
                                                          value={
                                                            editedReplyContent
                                                          }
                                                          onChange={
                                                            setEditedReplyContent
                                                          }
                                                          imagePreview={
                                                            editedReplyImagePreview ||
                                                            reply.imageUrl
                                                          }
                                                          onImageChange={(
                                                            e
                                                          ) => {
                                                            const file =
                                                              e.target.files[0];
                                                            if (file) {
                                                              const url =
                                                                URL.createObjectURL(
                                                                  file
                                                                );
                                                              setEditedReplyImage(
                                                                file
                                                              );
                                                              setEditedReplyImagePreview(
                                                                url
                                                              );
                                                            }
                                                          }}
                                                          onUpdate={() =>
                                                            handleUpdateReply(
                                                              reply.replyId,
                                                              cmt.id
                                                            )
                                                          }
                                                          onCancel={() => {
                                                            setEditingReplyId(
                                                              null
                                                            );
                                                            setEditedReplyContent(
                                                              ""
                                                            );
                                                            setEditedReplyImage(
                                                              null
                                                            );
                                                            setEditedReplyImagePreview(
                                                              null
                                                            );
                                                          }}
                                                        />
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
                                                    <div className="d-flex">
                                                      {cmt.user.id ===
                                                        user.id &&
                                                        !reply?.isLikedByCurrentUser && (
                                                          <LikedButton
                                                            commentId={cmt.id}
                                                            replyId={
                                                              reply.replyId
                                                            }
                                                            isLiked={false}
                                                            initialCount={
                                                              reply.likes
                                                                ?.length
                                                            }
                                                            onLikeToggle={(
                                                              commentId,
                                                              liked,
                                                              replyId
                                                            ) => {
                                                              if (liked) {
                                                                likeComment(
                                                                  commentId,
                                                                  replyId
                                                                );
                                                                setRefreshTrigger(
                                                                  (prev) =>
                                                                    !prev
                                                                );
                                                              }
                                                            }}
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
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
