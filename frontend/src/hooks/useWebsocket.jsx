import {useEffect, useRef, useState} from 'react'

export function useWebsocket(url, onMessage) {
    const [error, setError] = useState(null)
    const onMessageRef = useRef(onMessage)

    useEffect(() => {
        onMessageRef.current = onMessage;
    }, [onMessage]);

    useEffect(() => {
        let websocket
        let timer
        let closed = false

        const connect = () => {
            websocket = new WebSocket(url)
            // websocket.onopen = () => {console.log("ws connected")}
            websocket.onmessage = (e) => {onMessageRef.current(e)}
            websocket.onclose = () => {
                if (!closed) timer = setTimeout(connect, 5000)
            }
        }

        connect()

        return () => {
            closed = true
            clearTimeout(timer)
            websocket.close()
        }
    })
}