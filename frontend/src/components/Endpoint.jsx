import {StatusIndicator} from "./StatusIndicator.jsx";

export function Endpoint ({endpoint}) {
    return (
        <div>
            <StatusIndicator status={endpoint.status} />
            <span>API: {endpoint.uri}</span>
            <span>Last Request: {endpoint.timestamp}</span>
            <span>Response Time: {endpoint.elapsedTime}</span>
        </div>
    )
}