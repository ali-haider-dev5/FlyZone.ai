import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import LikeImage from "../../assets/forum-svg/like-blue.svg";
import SeenImage from "../../assets/forum-svg/seen-blue.svg";
import MessageImage from "../../assets/forum-svg/message-blue.svg";
import ForumImg from "../../assets/images/forum-img.png";
import LikeBlackImage from "../../assets/forum-svg/like-black.svg";
import MessageBlackImage from "../../assets/forum-svg/message-black.svg";
import LikeGradImage from "../../assets/forum-svg/like-gradiant.svg";
import MessageGradImage from "../../assets/forum-svg/message-gradiant.svg";
import ShareBlackImage from "../../assets/forum-svg/share-black.svg";
import ForumImage from "../../assets/forum-svg/forum.png";
import CommentImage from "../../assets/forum-svg/comment-forum.png";
import "../../assets/css/forumDetails.css";
import "../../assets/css/forumTable.css";
import UpcomingEvents from "../../components/UpcomingEvents";
import { useGetByIdThreadsMutation } from "../../features/forum/api";
export default function ForumDetail() {
    const { id } = useParams();
    const [thread, setThread] = useState([]);
    const [showReplyInput, setShowReplyInput] = useState(false);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [reply, setReply] = useState("");
    const [replies, setReplies] = useState([]);

    const handleReplyClick = () => {
        setShowReplyInput(!showReplyInput);
    };

    const handleCommentSubmit = () => {
        if (comment.trim()) {
            setComments([...comments, { text: comment, date: new Date().toLocaleString() }]);
            setComment("");
            setShowReplyInput(false);
        }
    };
    const handleReplySubmit = () => {
        if (reply.trim()) {
            setReplies([...replies, { text: reply, date: new Date().toLocaleString() }]);
            setReply("");
            setShowReplyInput(false);
        }
    };
    const [GetThreadById, { isLoading }] = useGetByIdThreadsMutation();
    const GetThreadData = async () => {
        try {
            const response = await GetThreadById(id);
            console.log(response);
            setThread(response?.data?.data || []);
        } catch (error) {
            console.error("Fetch Error:", error);
        }
    };
    useEffect(() => {
        GetThreadData();
    }, [id, GetThreadById]);

    return (
        <>
            <div className="container layout-space">
                <div className="main-forum-detail">
                    <div className="forum-detail-head d-flex flex-column flex-lg-row justify-content-between">
                        <div className="detail-head d-flex align-items-center">
                            <p>What an amazing catch today in the South Pacific!</p>
                        </div>
                        <div className="d-flex flex-column flex-lg-row flex-md-row flex-sm-row  gap-lg-5  gap-md-5 gap-sm-5 gap-2">
                            <div className="detail-head d-flex align-items-center">
                                <img src={SeenImage} alt="Seen" />
                                <p>{thread?.views}</p>
                            </div>
                        </div>
                    </div>
                    <div className="forum-post d-flex flex-column justify-content-between  flex-lg-row">
                        <div className="w-50">
                            <div className="post-section-0  d-flex flex-column flex-lg-row">
                                <div className="d-flex justify-content-center post-section-img">
                                    <img src={ForumImg} alt="forum" />
                                </div>
                                <div className="post-sub-section-0 d-flex flex-column align-self-center">
                                    <h1>{thread?.name}</h1>
                                    <p>{thread?.created_at}</p>
                                </div>
                            </div>
                            <div className="post-section-01">
                                <p id="post-section-para">
                                    {thread?.description}
                                </p>
                            </div>
                            <div className="post-social-media d-flex flex-column flex-sm-row flex-md-row flex-lg-row">
                                <button>
                                    <img src={LikeBlackImage} />
                                    Like
                                </button>
                                <button>
                                    <img src={ShareBlackImage} />
                                    Share
                                </button>
                            </div>
                            <div className=" mt-3">
                                <div className="post-reply p-3 mt-4" data-label="Quote">
                                    <input
                                        type="text"
                                        className="mt-2 w-100"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder="Write a reply..."
                                    />
                                    <div className="post-social-media m-0 mt-2 p-0 d-flex flex-column text-center flex-sm-row">
                                        <button>Upload Media</button>
                                        <button onClick={handleCommentSubmit}>Reply</button>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div >
                            <img src={ForumImage} width='400' />
                        </div>
                    </div>

                    {/* When we reply then after this show */}
                    <div className="forum-post first-post-detail-1 mt-3">
                        {comments.length > 0 &&
                            comments.map((cmt, index) => (
                                <div key={index} className="">
                                    <div className="post-right">
                                        <div className="d-flex post-first-social d-flex  flex-column flex-lg-row justify-content-lg-end justify-content-center end mb-2 align-items-center">
                                            <div className="d-flex align-items-center justify-content-center post-first-social-btn mt-3">
                                                <img src={LikeGradImage} width={15} />
                                                <p>29 likes</p>
                                            </div>
                                            <div className="d-flex align-items-center justify-content-center post-first-social-btn mt-3">
                                                <img src={MessageGradImage} width={15} />
                                                <p>14 replies</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="post-message card" data-label="Quote">
                                        <div className="post-section-0 d-flex flex-column flex-lg-row">
                                            <div className=" mt-3 p-3" >
                                                <img src={ForumImg} alt="forum" width={30} />
                                            </div>
                                            <div className="post-sub-section-0 d-flex flex-column align-self-center">
                                                <h1>New User</h1>
                                                <p>{cmt.date}</p>
                                                <p id="post-message-para">{cmt.text}</p>
                                            </div>

                                        </div>

                                        <div className="post-social-media d-flex flex-column justify-content-end flex-sm-row flex-md-row flex-lg-row mt-0 mb-4">
                                            <button>
                                                <img src={LikeBlackImage} />
                                                Like
                                            </button>
                                            <button onClick={handleReplyClick}>
                                                <img src={MessageBlackImage} />
                                                Reply
                                            </button>

                                        </div>
                                        {replies.length > 0 &&
                                            replies.map((cmt, index) => (
                                                <div key={index} >
                                                    
                                                    <div className="post-message card mx-4  mb-4" data-label="Quote">
                                                        <div className="post-section-0 d-flex flex-column flex-lg-row">
                                                            <div className=" mt-3 p-3" >
                                                                <img src={ForumImg} alt="forum" width={30} />
                                                            </div>
                                                            <div className="post-sub-section-0 d-flex flex-column align-self-center">
                                                                <h1>New User</h1>
                                                                <p>{cmt.date}</p>
                                                                <p id="post-message-para">{cmt.text}</p>
                                                            </div>

                                                        </div>


                                                    </div>
                                                </div>
                                            ))}
                                        {showReplyInput && (
                                            <div className="forum-post">
                                                <div data-label="Quote">
                                                    <input
                                                        type="text"
                                                        className="mt-2 w-100"
                                                        value={reply}
                                                        onChange={(e) => setReply(e.target.value)}
                                                        placeholder="Write a reply..."
                                                    />
                                                    <div className="post-social-media m-0 mt-2 p-0 d-flex flex-column text-center flex-sm-row">
                                                        <button>Upload Media</button>
                                                        <button onClick={handleReplySubmit}>Reply</button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                    </div>



                </div>
                <UpcomingEvents />
            </div>
        </>
    );
}
