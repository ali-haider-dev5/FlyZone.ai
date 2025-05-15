import Thread from "./forumDetail";
import { SocketProvider } from "./socket";

function App() {
  return (
    <>
      <SocketProvider>
        <Thread />
      </SocketProvider>
    </>
  );
}

export default App;