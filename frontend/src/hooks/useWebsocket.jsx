import {useState} from 'react'

export function useWebsocket(url, onMessage) {
    const [error, setError] = useState(null)


    let websocket

    const connect = () => {
        websocket = new WebSocket(url)
        // websocket.onopen = () => {console.log("ws connected")}
        websocket.onmessage = (e) => {onMessage(e)}
    }

    connect()

}