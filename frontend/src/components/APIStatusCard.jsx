import {memo} from "react";

const CLASS_STYLES = [
    { label: "No response", color: "#6b7280" }, // 0 / unknown
    { label: "Informational", color: "#2563eb" }, // 1xx
    { label: "Success", color: "#16a34a" }, // 2xx
    { label: "Redirect", color: "#0891b2" }, // 3xx
    { label: "Client error", color: "#d97706" }, // 4xx
    { label: "Server error", color: "#dc2626" }, // 5xx
];

function statusStyle(code) {
    return CLASS_STYLES[(code / 100) | 0] ?? CLASS_STYLES[0];
}

function formatTimestamp(value) {
    if (!value) return "Never";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Unknown";
    return date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "medium",
    });
}

/**
 * Props:
 *  - uri:            string   the monitored API URI
 *  - statusCode:     number   last HTTP status code (0 or null if no response)
 *  - responseTime: number   last response time in milliseconds
 *  - timestamp:  string | number | Date   timestamp of the last request
 */
function ApiStatusCard({
                                          uri,
                                          statusCode,
                                          responseTime,
                                          timestamp,
                                      }) {
    const { label, color } = statusStyle(statusCode);
    const hasResponse = Number.isFinite(responseTime);

    return (
        <article
            style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "14px 18px",
                border: "1px solid rgba(128,128,128,0.35)",
                borderLeft: `6px solid ${color}`,
                borderRadius: 8,
                fontFamily: "system-ui, sans-serif",
                maxWidth: 640,
            }}
        >
      <span
          role="img"
          aria-label={`${label}${statusCode ? `, status ${statusCode}` : ""}`}
          style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 0 4px ${color}33`,
              flexShrink: 0,
          }}
      />

            <div style={{ minWidth: 0, flex: 1 }}>
                <div
                    title={uri}
                    style={{
                        fontWeight: 600,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                    }}
                >
                    {uri}
                </div>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 2 }}>
                    Last request: {formatTimestamp(timestamp)}
                </div>
            </div>

            <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontWeight: 600, color }}>
                    {statusCode ? `${statusCode} ${label}` : label}
                </div>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 2 }}>
                    {hasResponse ? `${Math.round(responseTime)} ms` : "n/a"}
                </div>
            </div>
        </article>
    )
}
export default memo(ApiStatusCard)