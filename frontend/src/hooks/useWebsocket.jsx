import {useEffect, useRef, useState} from 'react'

export function useWebsocket(url, onMessage) {
    const onMessageRef = useRef(onMessage)
    const [readyState, setReadyState] = useState(WebSocket.CLOSED);

    useEffect(() => {
        onMessageRef.current = onMessage;
    }, [onMessage]);

    let websocket
    let timer

    const connect = () => {
        websocket = new WebSocket(url)
        const sync = () => {setReadyState(websocket.readyState)}
        sync()
        debugger
        websocket.onopen = () => {sync();debugger;}
        websocket.onmessage = (e) => {onMessageRef.current(e)}
        websocket.onclose = () => {
            sync()
            debugger
            if (!closed) timer = setTimeout(connect, 5000)
        }
    }

    connect()

    // return () => {
    //     closed = true
    //     clearTimeout(timer)
    //     websocket.close()
    // }

    // useEffect(() => {
    //     let websocket
    //     let timer
    //     let closed = false
    //
    //     const connect = () => {
    //         websocket = new WebSocket(url)
    //         const sync = () => {setReadyState(websocket.readyState)}
    //         sync()
    //         debugger
    //         websocket.onopen = () => {sync();debugger;}
    //         websocket.onmessage = (e) => {onMessageRef.current(e)}
    //         websocket.onclose = () => {
    //             sync()
    //             debugger
    //             if (!closed) timer = setTimeout(connect, 5000)
    //         }
    //     }
    //
    //     connect()
    //
    //     return () => {
    //         closed = true
    //         clearTimeout(timer)
    //         websocket.close()
    //     }
    // })

    return readyState
}