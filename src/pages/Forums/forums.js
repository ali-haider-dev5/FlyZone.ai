import Thread from "../";
import { SocketProvider } from "../../components/webSocketMemo";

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