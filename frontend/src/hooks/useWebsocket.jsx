import {useEffect, useRef, useState} from 'react'

export function useWebsocket(url, onMessage) {
    const [error, setError] = useState(null)
    const onMessageRef = useRef(onMessage)

    useEffect(() => {
        onMessageRef.current = onMessage;
    }, [onMessage]);

    useEffect(() => {
        let websocket

        const connect = () => {
            websocket = new WebSocket(url)
            // websocket.onopen = () => {console.log("ws connected")}
            websocket.onmessage = (e) => {onMessageRef.current(e)}
        }

        connect()
    })
}