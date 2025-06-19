import Thread from "./forumDetail";
import { SocketProvider } from "./socket";
import ForumTable from "../../components/ForumTable";
import Forum from "../../pages/Forums";

function App() {
  return (
    <>
      <SocketProvider>
        <Forum />
      </SocketProvider>
    </>
  );
}

export default App;
