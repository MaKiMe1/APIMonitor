import {useEffect, useRef, useState} from 'react'

export function useWebsocket(url, onMessage) {
    const onMessageRef = useRef(onMessage)
    const [readyState, setReadyState] = useState(WebSocket.CLOSED);

    useEffect(() => {
        onMessageRef.current = onMessage;
    }, [onMessage]);


    useEffect(() => {
        let websocket
        let timer
        let closed = false

        const connect = () => {
            websocket = new WebSocket(url)
            // const sync = () => {setReadyState(WebSwebsocket.readyState)}
            // sync()
            setReadyState(WebSocket.CONNECTING)
            websocket.onopen = () => {setReadyState(WebSocket.OPEN);}
            websocket.onmessage = (e) => {onMessageRef.current(e)}
            websocket.onclose = () => {
                // setReadyState(WebSocket.CLOSED)

                // if (!closed) timer = setTimeout(connect, 10000)
            }
        }

        connect()

        return () => {
            closed = true
            clearTimeout(timer)
            websocket.close()
        }
    })

    return readyState
}