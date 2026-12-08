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
        const {type, payload} = JSON.parse(e.data)

        const handlers = {
            created: (data) => setApis((prev) => ({...prev, [data.id]: data})),
            updated: ({data}) => setApis((prev) => ({...prev, [data.id]: data})),
            deleted: ({data}) => setApis(() => {
                delete apis[data.id]
                return apis
            }),
        }
        handlers[type]?.(payload)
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
