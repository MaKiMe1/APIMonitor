import {StatusIndicator} from "./StatusIndicator.jsx";

export function Endpoint ({endpoint}) {
    return (
        <div>
            <StatusIndicator/>
            <span>API: {endpoint.uri}</span>
        </div>
    )
}