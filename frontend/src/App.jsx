import './index.css'
import {useWebsocket} from "./hooks/useWebsocket.jsx";
import ApiStatusCard from "./components/APIStatusCard.jsx";
import {useCallback, useState} from "react";

function App() {
    const [ apis, setApis ] = useState({})

    const onmessage = (e) => {
        const payload = JSON.parse(e.data)
        if (payload) setApis((prev) => ({ ...prev, [payload.id]: payload }))
    }

    useWebsocket('ws://localhost:8080/ws/endpoints', onmessage)

    const handleSave = useCallback(async (id, changes) => {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/${id}/edit`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      })
      if (!res.ok) throw new Error("Save failed")
    }, [])

    const handleDelete = useCallback(async (id) => {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/${id}/delete`, { method: "DELETE" })
      if (!res.ok) throw new Error("Delete failed")
      setApis((prev) => { const next = { ...prev }; delete next[id]; return next; })
    }, [])

  return (
      <div className="flex w-full flex-col gap-3">
          {Object.values(apis).map((api) => (
              <ApiStatusCard key={api.id}
                             id={api.id}
                             uri={api.uri}
                             statusCode={api.status}
                             responseTime={api.elapsedTime}
                             timestamp={api.timestamp}
                             interval={api.interval}
                             onSave={handleSave}
                             onDelete={handleDelete}
              />
          ))}
      </div>
  )
}

export default App
