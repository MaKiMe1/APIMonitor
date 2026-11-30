import './App.css'
import {StatusIndicator} from "./components/StatusIndicator.jsx";
import {useWebsocket} from "./hooks/useWebsocket.jsx";

function App() {
    const { websocket, payload } = useWebsocket()

  return (
      <div className="App">
        <StatusIndicator
            size={40}
        />
      </div>
  )
}

export default App
