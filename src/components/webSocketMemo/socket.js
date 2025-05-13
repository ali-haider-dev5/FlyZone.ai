import { createContext, useMemo, useContext, useEffect, useState } from "react";
import io from "socket.io-client";

const server = "http://localhost:8000/";
// const server = "http://10.229.220.27"

const SocketContext = createContext();

const getSocket = () => useContext(SocketContext);

const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  console.log("isConnected : ",isConnected)

  useEffect(() => {
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MDc1NWZjNzkwMGE1ZjJkM2VkMTE1NiIsImZpcnN0TmFtZSI6ImZhdGltYSIsImxhc3ROYW1lIjoiYXJzaGFkIiwiZW1haWwiOiJmYXRpbWFhcnNoYWQxMThAZ21haWwuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzQ2NjA3OTk2LCJleHAiOjE3NDcyMTI3OTZ9.VZEugy6NaZ1SmWB9lQLo0LNzMJtN0WeNfYCK5d-sMrM";

    if (!token) {
      console.error("No authentication token found");
      return;
    }

    // const socketInstance = io(server, {
    //   auth: {
    //     token: token,
    //   },
    //   autoConnect: false,
    // });

    const socketInstance = io(server, {
      auth: { token },
      autoConnect: true, // Changed to auto-connect
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    setSocket(socketInstance);

   // Connection handlers
    const onConnect = () => {
      setIsConnected(true);
      console.log("Socket connected");
    };

    const onDisconnect = () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    };

    // Event handlers
    const onThreadUpdate = (data) => {
      console.log("Thread updated:", data);
    };

    const onUserJoined = (data) => {
      console.log("User joined:", data.userId);
    };

    const onUserLeft = (data) => {
      console.log("User left:", data.userId);
    };

    // Set up listeners
    socketInstance.on("connect", onConnect);
    socketInstance.on("disconnect", onDisconnect);
    socketInstance.on("THREAD_UPDATE", onThreadUpdate);
    socketInstance.on("USER_JOINED", onUserJoined);
    socketInstance.on("USER_LEFT", onUserLeft);

    // Cleanup on unmount
    return () => {
      socketInstance.off("connect", onConnect);
      socketInstance.off("disconnect", onDisconnect);
      socketInstance.off("THREAD_UPDATE", onThreadUpdate);
      socketInstance.off("USER_JOINED", onUserJoined);
      socketInstance.off("USER_LEFT", onUserLeft);
      socketInstance.disconnect();
    };
  }, []);

  // Memoized socket actions
  const socketActions = useMemo(() => ({
    joinThread: (threadId) => {
      socket?.emit("JOIN_THREAD", { threadId });
    },
    leaveThread: (threadId) => {
      socket?.emit("LEAVE_THREAD", { threadId });
    },
    postComment: (threadId, content, isReply = false, commentId = null) => {
      socket?.emit("NEW_COMMENT", { threadId, content, isReply, commentId });
    },
    onThreadComments: (callback) => {
      socket?.on("THREAD_COMMENTS", callback);
      return () => socket?.off("THREAD_COMMENTS", callback);
    },
    onThreadUpdate: (callback) => {
      socket?.on("THREAD_UPDATE", callback);
      return () => socket?.off("THREAD_UPDATE", callback);
    },
    onUserJoined: (callback) => {
      socket?.on("USER_JOINED", callback);
      return () => socket?.off("USER_JOINED", callback);
    },
    onUserLeft: (callback) => {
      socket?.on("USER_LEFT", callback);
      return () => socket?.off("USER_LEFT", callback);
    },
    onError: (callback) => {
      socket?.on("ERROR", callback);
      socket?.on("NEW_COMMENT_ERROR", callback);
      return () => {
        socket?.off("ERROR", callback);
        socket?.off("NEW_COMMENT_ERROR", callback);
      };
    }
  }), [socket]);

  return (
    <SocketContext.Provider value={{ socket, isConnected, ...socketActions }}>
      {children}
    </SocketContext.Provider>
  );
};

export { SocketProvider, getSocket };
