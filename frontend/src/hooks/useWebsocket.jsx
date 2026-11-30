import {useState} from 'react'

export const useWebsocket = () => {
    const [payload, setPayload] = useState(null)
    const [error, setError] = useState(null)

    const socketUrl = 'ws://localhost:8080/ws/endpoints'

    const websocket = new WebSocket(socketUrl)
    websocket.onopen = () => {console.log("open ws!")}
    websocket.onmessage = (e) => {console.log(JSON.parse(e.data))}

    return {
        websocket,
        payload: payload
    }
}