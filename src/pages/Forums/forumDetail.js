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
  const user = JSON.parse(localStorage.getItem("user"));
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
      const newReply = {
        content: reply,
        commentId: activeReplyIndex,
        isReply: true,
        threadId: threadIds,
      };
      console.log(newReply, "newReply");
      setReply("");
      setShowReplyInput(false);
      postComment(activeReplyIndex, reply, false, threadIds);
      // postComment(newReply);
    }
  };

  const handleDeleteComment = async (id) => {
    try {
      // If DeleteComments is an RTK Query mutation hook, you need to call .unwrap()
      const response = await DeleteComments(id).unwrap();

      // Assuming your API returns { success: boolean, message: string }
      if (response.success) {
        toast.success(response.message || "Comment deleted successfully");
      } else {
        toast.error(response.message || "Failed to delete comment");
      }
    } catch (error) {
      // Log the full error object for debugging
      console.error("Error deleting comment:", error);

      // Try to pull a useful message out of error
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
      // 1️⃣ Preview locally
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
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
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
    e.preventDefault();
    if (newComment.trim() && isConnected) {
      postComment(threadId, newComment, false, null);
      setNewComment("");
    }
  };
  console.log(newComments, "comments");

  return (
    <>
      <ToastContainer />
      <div className="container layout-space ">
        <div className="main-forum-detail ">
          <div className="forum-detail-head d-flex flex-column flex-lg-row justify-content-between">
            <div className="detail-head d-flex align-items-center">
              <p>{comments?.title}</p>
            </div>
            <div className="d-flex flex-column flex-lg-row flex-md-row flex-sm-row  gap-lg-5  gap-md-5 gap-sm-5 gap-2">
              <div className="detail-head d-flex align-items-center">
                {/* <button className="btn btn-white text-capitalize">
                                    <MdEdit size={20}/>
                                    Add Comment
                                </button> */}
              </div>
            </div>
          </div>
          <div className="forum-post d-flex flex-column  justify-content-lg-between   flex-lg-row gap-lg-5 mt-5">
            <div>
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
                        <p>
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
                        </p>
                      </>
                    ) : (
                      <div className="d-flex flex-column justify-content-center align-items-center">
                        <button className="chatbot-img">
                          <img src={ChatBot_Image} />
                        </button>
                        <h6 className="mb-0">{comments?.user?.firstName}</h6>
                        <p>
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
                        </p>
                      </div>
                    )}

                    <div>
                      <p>{comments?.description}</p>
                    </div>
                  </div>

                  {/* <div className="post-social-media d-flex flex-column flex-sm-row flex-md-row flex-lg-row gap-2">
                                        <button className="d-flex align-items-center justify-content-center">
                                            <img src={LikeBlackImage} />
                                            <p className="m-0 text-white">29</p>
                                        </button>
                                        <button className="d-flex align-items-center justify-content-center">
                                            <img src={MessageBlackImage} />
                                            <p className="m-0 text-white">29</p>
                                        </button>
                                        <button className="d-flex align-items-center justify-content-center">R
                                            <img src={ShareBlackImage} />
                                        </button>
                                    </div> */}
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
            <div className="d-flex align-items-center gap-2">
              <button className="btn like-button">
                <div className="white-box">
                  <img src={LikeSvg} />
                </div>
                like
              </button>
              <button
                className="btn comment-button"
                onClick={() => {
                  if (!isUserLoggedIn) {
                    toast.warning("Need to login for comment");
                    navigate("/login");
                  } else {
                    setShowInput(!showInput);
                  }
                }}
              >
                <div className="white-box">
                  <img src={CommentSvg} />
                </div>
                Comment
              </button>
            </div>
            <form onSubmit={handleSubmit} className="comment-form">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write your comment..."
                required
              />
              <button type="submit" disabled={!isConnected}>
                {isConnected ? "Post Comment" : "Connecting..."}
              </button>
            </form>

            {/* Input field and send button */}
            {/* {showInput && isUserLoggedIn && (
              <div className="mt-lg-0 mt-2 py-3" data-label="Quote">
                <div className="comment-section">
                  <textarea
                    className="form-control textarea-comment"
                    value={newComment}
                    rows={3}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        if (comment.trim()) {
                          handleCommentSubmit();
                        }
                      }
                    }}
                    placeholder="Write a reply..."
                  />
                  <span className="upload-image">
                    <IoIosAttach />
                    <input type="file" onChange={handleImageChange} />
                  </span>
                  <span className="mt-2 d-flex justify-content-end">
                    <button
                      className="reply-button"
                      onClick={handleCommentSubmit}
                      disabled={!isUserLoggedIn || !comment.trim()}
                    >
                      <div className="white-box">
                        <img src={CommentSvg} />
                      </div>
                      Reply
                    </button>
                  </span>
                </div>
              </div>
            )} */}
          </div>
        </div>
        <div className="post-section-0 main-forum-detail">
          <h2>Comments</h2>
          <hr></hr>
          <div>
            {paginatedComments.length > 0 &&
              paginatedComments.map((cmt, index) => (
                <div key={index}>
                  <div className="forum-post d-flex gap-2 flex-column">
                    <div className="post-sub-section-0 box-shadow-added d-flex flex-column align-self-center w-100">
                      <div className="d-flex gap-2 align-items-start mt-4">
                        {cmt?.user?.imageUrl ? (
                          <>
                            <img src={cmt?.user?.imageUrl} width="50px" />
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
                          <div className="d-flex flex-column justify-content-center align-items-center">
                            <button className="chatbot-img">
                              <img src={ChatBot_Image} />
                            </button>
                            <h6 className="mb-0">{cmt?.user?.firstName}</h6>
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
                          </div>
                        )}

                        <div className="w-100">
                          <div className="d-flex justify-content-between">
                            <p className="m-0">{cmt?.content}</p>
                            <div>
                              <img src={ThreadPic} width="300px" />
                            </div>
                          </div>
                          <div className="d-flex justify-content-end gap-2 mt-2">
                            <div
                              className={`d-flex align-items-center justify-content-center ${
                                activeReplyIndex === cmt?.id
                                  ? "active-reply"
                                  : ""
                              }`}
                              onClick={() =>
                                handleReplyClick(cmt?.id, cmt.thread)
                              }
                            >
                              <span className="reply-button">
                                <div className="white-box">
                                  <img src={CommentSvg} />
                                </div>
                                Reply
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {(cmt.user.id === user.id || user.role === "admin") && (
                        <div
                          className="delete-comment"
                          onClick={() => handleDeleteComment(cmt.id)}
                        >
                          <CiTrash />
                        </div>
                      )}
                    </div>
                    {activeReplyIndex === cmt?.id && (
                      <div>
                        {isUserLoggedIn ? (
                          <div className="comment-section w-100 d-flex flex-column gap-2">
                            <textarea
                              className="reply-input flex-grow-1 p-1"
                              value={reply}
                              onChange={(e) => setReply(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                  e.preventDefault();
                                  if (reply.trim()) {
                                    handleReplySubmit();
                                  }
                                }
                              }}
                              placeholder="Write a reply..."
                            />
                            <div className="d-flex justify-content-end">
                              <button
                                className="reply-button"
                                onClick={handleReplySubmit}
                                disabled={!isUserLoggedIn || !reply.trim()}
                              >
                                Add Reply
                              </button>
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
                          const isNotLast = replyIndex < cmt.replies.length - 1;
                          return (
                            <div
                              key={replyIndex}
                              className={`d-flex gap-2 mt-3 ${
                                isNotLast ? "divider-here" : ""
                              } p-3 pt-0 pb-0 mb-2`}
                            >
                              <div className="post-sub-section-0 d-flex flex-column align-self-center w-100">
                                <div className="d-flex gap-2">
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
                                    <div className="d-flex flex-column justify-content-center align-items-center">
                                      <button className="chatbot-img reply">
                                        <img src={ChatBot_Image} />
                                      </button>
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
                                    <p>{reply.content}</p>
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
        {/* <UpcomingEvents /> */}
      </div>
    </>
  );
}
