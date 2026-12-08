import './index.css'
import {useWebsocket} from "./hooks/useWebsocket.jsx"
import ApiStatusCard from "./components/APIStatusCard.jsx"
import {useState} from "react"
import {Statusbar} from "./components/Statusbar.jsx"
import AddApiButton from "./components/AddApiButton.jsx"
import {ToastContainer} from "react-toastify"

function App() {
    const [ apis, setApis ] = useState({})

    const onmessage = (e) => {
        const {type, message} = JSON.parse(e.data)
        
        const handlers = {
            created: (payload) => setApis((prev) => ({...prev, [payload.id]: payload})),
            updated: (payload) => setApis((prev) => ({...prev, [payload.id]: payload})),
            deleted: (payload) => setApis((prev) => {
                const next = {...prev}
                delete next[payload.id]
                return next
            }),
        }
        handlers[type]?.(message)
    }

    const readyState = useWebsocket(`${import.meta.env.VITE_SOCKET_URL}/ws/endpoints`, onmessage)

  return (
      <>
          <Statusbar readyState={readyState}/>
          <div className="flex w-full flex-col gap-3">
              <AddApiButton/>
              {Object.values(apis).map((api) => (
                  <ApiStatusCard key={api.id}
                                 id={api.id}
                                 uri={api.uri}
                                 statusCode={api.status}
                                 responseTime={api.elapsedTime}
                                 timestamp={api.timestamp}
                                 interval={api.interval}
                  />
              ))}
          </div>
          <ToastContainer
            theme="dark"
            pauseOnHover={false}
            pauseOnFocusLoss={false}
          />
      </>
  )
}

export default App
