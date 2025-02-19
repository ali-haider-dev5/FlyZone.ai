
import React from "react";
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import '../../assets/css/forumDetails.css'
import LikeImage from '../../assets/forum-svg/like-blue.svg'
import SeenImage from '../../assets/forum-svg/seen-blue.svg'
import MessageImage from '../../assets/forum-svg/message-blue.svg'
import ForumImg from "../../assets/images/forum-img.png";
import LikeBlackImage from "../../assets/forum-svg/like-black.svg";
import MessageBlackImage from "../../assets/forum-svg/message-black.svg";
import ShareBlackImage from "../../assets/forum-svg/share-black.svg";
import ForumImage from "../../assets/forum-svg/forum.png";







export default function ForumDetail() {
    return (
        <>
            <MiniNavbar />
            <MainNavbar />
            <div className="container mt-4">
                <div className="main-forum-detail">
                    <div className="forum-detail-head">
                        <div className="detail-head"><p>What an amazing catch today in the South Pacific!</p></div>
                        <div className="d-flex gap-5">
                            <div className="detail-head">
                                <img
                                    src={LikeImage}
                                    alt="like"
                                />
                                <p>910</p>

                            </div>
                            <div className="detail-head">
                                <img
                                    src={MessageImage}
                                    alt="message"
                                />
                                <p>63,758</p>

                            </div>
                            <div className="detail-head">
                                <img
                                    src={SeenImage}
                                    alt="Seen"
                                />
                                <p>57,266</p>

                            </div>
                        </div>
                    </div>
                    <div className="forum-post">
                        <div className="post-left">
                            <div className="post-section-0">
                                <div>
                                <img src={ForumImg} alt="forum" />

                                </div>
                                <div className="post-sub-section-0">
                                <h1>What an amazing catch today in the South Pacific!</h1>
                                <p>02-12-2025 03:07 PM</p>
                                </div>
                               
                            </div>
                            <div className="post-section-01">
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                </p>
                            </div>
                            <div className="post-social-media">
                                <button>
                                    <img src={LikeBlackImage}/>
                                    Like
                                </button>
                                <button>
                                    <img src={MessageBlackImage}/>
                                    Reply
                                </button>
                                <button>
                                    <img src={ShareBlackImage}/>
                                    Share
                                </button>
                            </div>
                        </div>
                        <div className="post-right">
                            <img src={ForumImage}/>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
