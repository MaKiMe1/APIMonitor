import './index.css'
import {useWebsocket} from "./hooks/useWebsocket.jsx";
import ApiStatusCard from "./components/APIStatusCard.jsx";
import {useCallback, useState} from "react";
import {Statusbar} from "./components/Statusbar.jsx";

function App() {
    const [ apis, setApis ] = useState({})

    const onmessage = (e) => {
        const payload = JSON.parse(e.data)
        if (payload) setApis((prev) => ({ ...prev, [payload.id]: payload }))
    }

    const readyState = useWebsocket(`${import.meta.env.VITE_SOCKET_URL}/ws/endpoints`, onmessage)

    // const handleSave = useCallback(async (id, changes) => {
    //   await makeRequest('PUT', `${id}/endpoints`, changes)
    // }, [])

    const onDelete = useCallback(async (id) => {
      setApis((prev) => { const next = { ...prev }; delete next[id]; return next; })
    }, [])

  return (
      <>
          <Statusbar readyState={readyState}/>
          <div className="flex w-full flex-col gap-3">
              {Object.values(apis).map((api) => (
                  <ApiStatusCard key={api.id}
                                 id={api.id}
                                 uri={api.uri}
                                 statusCode={api.status}
                                 responseTime={api.elapsedTime}
                                 timestamp={api.timestamp}
                                 interval={api.interval}
                                 onDelete={onDelete}
                  />
              ))}
          </div>
      </>
  )
}

export default App
