import React, { useState, useEffect } from "react";
import { useSocket } from "./socket";

const Thread = ({ threadId = "6812a671777e8aa1b9d339bc" }) => {
  const { 
    joinThread, 
    leaveThread, 
    postComment,
    onThreadComments,
    onThreadUpdate,
    onUserJoined,
    onUserLeft,
    isConnected
  } = useSocket();
  
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [activeUsers, setActiveUsers] = useState(new Set());
  const [imageUrl, setImageUrl] = useState("https://api.flyzone.ai/uploads/images/1745313900510-Chub-Cay-Invitational.e00dfdc469e565cb5bd7.png")
  const [isReply, setIsReply] = useState(true)
  const [commentId, setCommentId] = useState("682491234adcd2e07f0d75b2")

  useEffect(() => {
    if (!threadId || !isConnected) return;

    joinThread(threadId);

    const handleThreadComments = ({ threadId: receivedThreadId, comments }) => {
      if (receivedThreadId === threadId) {
        setComments(comments.comments);
      }
    };

    const handleThreadUpdate = ({ threadId: receivedThreadId, comments }) => {
      if (receivedThreadId === threadId) {
        setComments(comments.comments);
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

    // Get cleanup functions for all listeners
    const cleanups = [
      onThreadComments(handleThreadComments),
      onThreadUpdate(handleThreadUpdate),
      onUserJoined(handleUserJoined),
      onUserLeft(handleUserLeft)
    ];

    // Cleanup when component unmounts
    return () => {
      leaveThread(threadId);
      cleanups.forEach(cleanup => cleanup());
    };
  }, [threadId, isConnected]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim() && isConnected) {
      postComment(threadId, newComment, isReply, commentId, imageUrl);
      setNewComment("");
    }
  };
  console.log(comments,"comments")
  return (
    <div className="thread-container">
      <h2>Thread: {threadId}</h2>
      
      <div className="active-users">
        <h3>Active Users: {activeUsers.size}</h3>
        <ul>
          {Array.from(activeUsers).map(userId => (
            <li key={userId}>{userId}</li>
          ))}
        </ul>
      </div>

      <div className="comments-section">
        <h3>Comments</h3>
        <ul className="comments-list">
          {comments.map(comment => (
            <li key={comment.id} className="comment">
              <div className="comment-header">
                <img 
                  src={comment.user.imageUrl} 
                  alt={comment.user.firstName} 
                  className="user-avatar"
                />
                <span className="user-name">
                  {comment.user.firstName} {comment.user.lastName}
                </span>
              </div>
              <p className="comment-content">{comment.content}</p>
              
              {comment.replies?.length > 0 && (
                <div className="replies">
                  {comment.replies.map(reply => (
                    <div key={reply.replyId} className="reply">
                      <div className="reply-header">
                        <img 
                          src={reply.user.imageUrl} 
                          alt={reply.user.firstName} 
                          className="user-avatar"
                        />
                        <span className="user-name">
                          {reply.user.firstName} {reply.user.lastName}
                        </span>
                      </div>
                      <p className="reply-content">{reply.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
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
    </div>
  );
};

export default Thread;