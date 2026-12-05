import {memo, useState} from "react"
import {makeRequest} from "../utils/restGateway.jsx";

// Full class names are listed so Tailwind's compiler can detect them.
const CLASS_STYLES = [
    { label: "No response", dot: "bg-gray-500", ring: "ring-gray-500/25", border: "border-l-gray-500", text: "text-gray-600 dark:text-gray-400" },
    { label: "Informational", dot: "bg-blue-600", ring: "ring-blue-600/25", border: "border-l-blue-600", text: "text-blue-700 dark:text-blue-400" },
    { label: "Healthy", dot: "bg-green-600", ring: "ring-green-600/25", border: "border-l-green-600", text: "text-green-700 dark:text-green-400" },
    { label: "Redirect", dot: "bg-cyan-600", ring: "ring-cyan-600/25", border: "border-l-cyan-600", text: "text-cyan-700 dark:text-cyan-400" },
    { label: "Client error", dot: "bg-amber-500", ring: "ring-amber-500/25", border: "border-l-amber-500", text: "text-amber-700 dark:text-amber-400" },
    { label: "Server error", dot: "bg-red-600", ring: "ring-red-600/25", border: "border-l-red-600", text: "text-red-700 dark:text-red-400" },
]

function statusStyle(code) {
    return CLASS_STYLES[(code / 100) | 0] ?? CLASS_STYLES[0]
}

function formatTimestamp(value) {
    if (!value) return "Never"
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return "Unknown"
    return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "medium" })
}

function formatInterval(seconds) {
    if (!Number.isFinite(seconds)) return "n/a"
    if (seconds >= 60 && seconds % 60 === 0) return `every ${seconds / 60} min`
    return `every ${seconds} s`
}

function validate(uri, interval) {
    try {
        const url = new URL(uri)
        if (!["http:", "https:"].includes(url.protocol)) {
            return "The URL must start with http:// or https://"
        }
    } catch {
        return "Enter a valid URL"
    }
    const n = Number(interval)
    if (!Number.isInteger(n) || n < 1) {
        return "The interval must be a whole number of seconds, 1 or more"
    }
    return null
}

/* Icons (inline SVG, no dependency) */
function Icon({ path }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
        >
            <path d={path} />
        </svg>
    )
}

const ICONS = {
    edit: "M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10",
    delete: "M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0",
    accept: "M4.5 12.75l6 6 9-13.5",
    cancel: "M6 18L18 6M6 6l12 12",
}

const TONES = {
    neutral: "text-gray-600 hover:bg-gray-100 focus-visible:ring-gray-400 dark:text-gray-300 dark:hover:bg-gray-800",
    danger: "text-red-600 hover:bg-red-50 focus-visible:ring-red-500 dark:text-red-400 dark:hover:bg-red-950",
    confirm: "text-green-700 hover:bg-green-50 focus-visible:ring-green-500 dark:text-green-400 dark:hover:bg-green-950",
}

function IconButton({ label, icon, onClick, disabled, tone = "neutral" }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}
            disabled={disabled}
            className={`rounded-md p-1 focus:outline-none focus-visible:ring-2 disabled:opacity-50 ${TONES[tone]}`}
        >
            <Icon path={ICONS[icon]} />
        </button>
    )
}

const inputClass =
    "h-6 rounded-md border bg-white px-2 text-sm text-gray-900 focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100"

/**
 * Props:
 *  - id:              identifier of the monitored API
 *  - uri:             monitored API URI
 *  - interval: request interval in seconds
 *  - statusCode:      last HTTP status code (0 or null if no response)
 *  - responseTime:  last response time in milliseconds
 *  - timestamp:   timestamp of the last request (ISO string, epoch ms or Date)
 *  - onSave(id, { uri, interval }):  called when an edit is accepted (may be async)
 *  - onDelete(id):    called when deletion is confirmed (may be async)
 *
 * Wrap onSave/onDelete in useCallback in the parent, otherwise memo()
 * cannot skip re-renders of unchanged cards.
 */
function ApiStatusCard({
                           id,
                           uri,
                           interval,
                           statusCode,
                           responseTime,
                           timestamp,
                           onSave,
                           onDelete,
                       }) {
    const [mode, setMode] = useState("view") // "view" | "edit" | "confirmDelete"
    const [draftUri, setDraftUri] = useState(uri)
    const [draftInterval, setDraftInterval] = useState(String(interval ?? ""))
    const [error, setError] = useState(null)
    const [busy, setBusy] = useState(false)

    const { label, dot, ring, border, text } = statusStyle(statusCode)
    const hasResponse = Number.isFinite(responseTime)
    const editing = mode === "edit"

    const startEdit = () => {
        setDraftUri(uri)
        setDraftInterval(String(interval ?? ""))
        setError(null)
        setMode("edit")
    }

    const cancel = () => {
        setError(null)
        setMode("view")
    }

    const save = async () => {
        const problem = validate(draftUri.trim(), draftInterval)
        if (problem) {
            setError(problem)
            return
        }
        setBusy(true)
        try {
            const body = { uri: draftUri.trim(), interval: Number(draftInterval) }
            await makeRequest('PUT', `${id}/edit`, body)
            setError(null)
            setMode("view")
            onSave()
        } catch {
            setError("Saving failed. Try again.")
        } finally {
            setBusy(false)
        }
    }

    const confirmDelete = async () => {
        setBusy(true)
        try {
            await makeRequest('DELETE', `${id}/delete`, {})
            onDelete(id)
        } catch {
            setError("Deleting failed. Try again.")
            setMode("view")
            setBusy(false)
        }
    }

    const handleKeyDown = (event) => {
        if (event.key === "Enter") save()
        if (event.key === "Escape") cancel()
    }

    const inputBorder = error
        ? "border-red-500 focus:ring-red-500/30"
        : "border-gray-300 focus:border-blue-500 focus:ring-blue-500/30 dark:border-gray-600"

    // The second line on the left keeps its height in every mode.
    let message = formatTimestamp(timestamp)
    let messageClass = "text-gray-500 dark:text-gray-400"
    if (error) {
        message = error
        messageClass = "text-red-600 dark:text-red-400"
    } else if (mode === "confirmDelete") {
        message = "Delete this API?"
        messageClass = "text-red-600 dark:text-red-400"
    } else if (mode === "view") {
        message = `Last request: ${message}`
    }

    return (
        <article
            className={`w-full rounded-lg border-2 border-l-8 px-4 py-2 shadow-sm dark:bg-gray-900 ${border}`}
        >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
                {/* Left: indicator, URI, timestamp / message */}
                <div className="flex min-w-0 flex-1 items-center gap-4">
          <span
              role="img"
              aria-label={`${label}${statusCode ? `, status ${statusCode}` : ""}`}
              className={`h-3.5 w-3.5 shrink-0 rounded-full ring-4 ${dot} ${ring}`}
          />
                    <div className="min-w-0 flex-1">
                        <div className="flex h-6 items-center">
                            {editing ? (
                                <input
                                    type="url"
                                    aria-label="URL"
                                    value={draftUri}
                                    onChange={(e) => setDraftUri(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    disabled={busy}
                                    className={`${inputClass} ${inputBorder} w-full font-semibold`}
                                    autoFocus
                                />
                            ) : (
                                <span
                                    title={uri}
                                    className="truncate font-semibold text-gray-900 dark:text-gray-100"
                                >
                  {uri}
                </span>
                            )}
                        </div>
                        <div className={`flex h-6 items-center text-sm ${messageClass}`}>
              <span className="truncate" role={error ? "alert" : undefined}>
                {message}
              </span>
                        </div>
                    </div>
                </div>

                {/* Right: status, response time, interval, buttons */}
                <div className="flex items-center gap-4 md:justify-end">
                    <div className="md:min-w-[11rem] md:text-right">
                        <div className={`flex h-6 items-center font-semibold md:justify-end ${text}`}>
                            {statusCode ? `${statusCode} ${label}` : label}
                        </div>
                        <div className="flex h-6 items-center gap-1 text-sm text-gray-500 md:justify-end dark:text-gray-400">
                            <span>{hasResponse ? `${Math.round(responseTime)} ms` : "n/a"}</span>
                            <span aria-hidden="true">{"\u00b7"}</span>
                            {editing ? (
                                <>
                                    <span>every</span>
                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        aria-label="Interval in seconds"
                                        value={draftInterval}
                                        onChange={(e) => setDraftInterval(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        disabled={busy}
                                        className={`${inputClass} ${inputBorder} w-16`}
                                    />
                                    <span>s</span>
                                </>
                            ) : (
                                <span>{formatInterval(interval)}</span>
                            )}
                        </div>
                    </div>

                    <div className="flex w-[3.75rem] shrink-0 justify-end gap-1">
                        {mode === "view" && (
                            <>
                                <IconButton label="Edit" icon="edit" onClick={startEdit} />
                                <IconButton
                                    label="Delete"
                                    icon="delete"
                                    tone="danger"
                                    onClick={() => {
                                        setError(null)
                                        setMode("confirmDelete")
                                    }}
                                />
                            </>
                        )}
                        {editing && (
                            <>
                                <IconButton label="Accept" icon="accept" tone="confirm" onClick={save} disabled={busy} />
                                <IconButton label="Cancel" icon="cancel" onClick={cancel} disabled={busy} />
                            </>
                        )}
                        {mode === "confirmDelete" && (
                            <>
                                <IconButton label="Confirm delete" icon="accept" tone="danger" onClick={confirmDelete} disabled={busy} />
                                <IconButton label="Cancel" icon="cancel" onClick={cancel} disabled={busy} />
                            </>
                        )}
                    </div>
                </div>
            </div>
        </article>
    )
}

export default memo(ApiStatusCard)
