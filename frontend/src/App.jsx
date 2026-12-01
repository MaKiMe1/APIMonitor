import './App.css'
import {useWebsocket} from "./hooks/useWebsocket.jsx";
import ApiStatusCard from "./components/APIStatusCard.jsx";
import {useState} from "react";

function App() {
    const [ apis, setApis ] = useState({})

    const onmessage = (e) => {
        const payload = JSON.parse(e.data)
        if (payload) setApis((prev) => ({ ...prev, [payload.id]: payload }))
    }

    useWebsocket('ws://localhost:8080/ws/endpoints', onmessage)

  return (
      <div className="App">
          {Object.values(apis).map((api) => (
              <ApiStatusCard key={api.id}
                             uri={api.uri}
                             statusCode={api.status}
                             responseTime={api.elapsedTime}
                             timestamp={api.timestamp}
              />
          ))}
      </div>
  )
}

export default App
