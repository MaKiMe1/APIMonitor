
const STATES = {
    [WebSocket.CONNECTING]: {
        text: "Connecting...",
        bar: "bg-amber-500 text-gray-900",
        dot: "bg-gray-900 animate-pulse",
    },
    [WebSocket.OPEN]: {
        text: "Live",
        bar: "bg-green-600 text-white",
        dot: "bg-white",
    },
    [WebSocket.CLOSING]: {
        text: "Closing...",
        bar: "bg-amber-500 text-gray-900",
        dot: "bg-gray-900 animate-pulse",
    },
    [WebSocket.CLOSED]: {
        text: "Disconnected. Reconnecting...",
        bar: "bg-red-600 text-white",
        dot: "bg-white",
    },
}

export function Statusbar({readyState}) {
    const { text, bar, dot } = STATES[readyState] ?? STATES[WebSocket.CONNECTING]

    return (
        <div
            role="status"
            aria-live="polite"
            className={`sticky top-0 z-10 flex h-6 w-full items-center justify-center gap-2 text-xs font-medium ${bar}`}
        >
            <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
            <span>{text}</span>
        </div>
    )
}