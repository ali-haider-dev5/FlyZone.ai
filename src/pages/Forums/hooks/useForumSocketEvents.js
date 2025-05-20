import { useEffect } from "react";

export default function useForumSocketEvents({
  threadId,
  isConnected,
  joinThread,
  leaveThread,
  onThreadComments,
  onThreadUpdate,
  onUserJoined,
  onUserLeft,
  setCommentsFromSocket,
  refreshTrigger,
}) {
  useEffect(() => {
    if (!threadId || !isConnected) return;

    joinThread(threadId);

    const handleThreadComments = ({ threadId: receivedThreadId, comments }) => {
      if (receivedThreadId === threadId) {
        setCommentsFromSocket(comments.comments);
      }
    };

    const handleThreadUpdate = ({ threadId: receivedThreadId, comments }) => {
      if (receivedThreadId === threadId) {
        setCommentsFromSocket(comments.comments);
      }
    };

    const handleUserJoined = ({ userId }) => {
      // Handle if needed
    };

    const handleUserLeft = ({ userId }) => {
      // Handle if needed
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
}
