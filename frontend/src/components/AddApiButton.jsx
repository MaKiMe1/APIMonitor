import {useEffect, useState} from "react"
import {createPortal} from "react-dom"
import {makeRequest} from "../utils/restGateway.jsx"
import {toast} from "react-toastify"

function validateUrl(uri) {
    try {
        const url = new URL(uri)
        if (!["http:", "https:"].includes(url.protocol)) {
            return "The URL must start with http:// or https://"
        }
    } catch {
        return "Enter a valid URL"
    }
    return null
}

function validateInterval(interval) {
    const n = Number(interval)
    if (!Number.isInteger(n) || n < 1) {
        return "The interval must be a positive integer"
    }
    return null
}

const inputClass =
    "mt-1 h-9 w-full rounded-md border border-gray-700 bg-gray-800 px-3 text-sm text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-60";

/**
 * Plus icon button. Clicking it opens a dialog with a URL field and an
 * interval field. Save sends a POST request to `endpoint` with the body
 * { uri, interval }.
 *
 */
export default function AddApiButton() {
    const [open, setOpen] = useState(false);
    const [uri, setUri] = useState("");
    const [interval, setInterval] = useState("10");
    const [urlError, setUrlError] = useState(null)
    const [intervalError, setIntervalError] = useState(null)
    const [busy, setBusy] = useState(false);

    const openDialog = () => {
        setUri("")
        setInterval("10")
        setUrlError(null)
        setIntervalError(null)
        setOpen(true)
    };

    const closeDialog = () => {
        if (!busy) setOpen(false);
    };

    // Escape closes the dialog
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event) => {
            if (event.key === "Escape" && !busy) setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open, busy]);

    const save = async (event) => {
        event.preventDefault()
        setUrlError(null)
        setIntervalError(null)
        const problemUrl = validateUrl(uri.trim())
        const problemInterval = validateInterval(interval)
        if (problemUrl || problemInterval) {
            setUrlError(problemUrl)
            setIntervalError(problemInterval)
            return
        }

        setBusy(true)

        let response
        try {
            response = await makeRequest('POST', '/add', {uri: uri.trim(), interval: Number(interval)})
            // const response = await fetch(endpoint, {
            //     method: "POST",
            //     headers: { "Content-Type": "application/json" },
            //     body: JSON.stringify({ uri: uri.trim(), intervalSeconds: Number(interval) }),
            // });
            // if (!response.ok) {
            //     setError(`Saving failed (status ${response.status}).`);
            //     return;
            // }
            // const created = await response.json().catch(() => null);
            // onCreated?.(created);
            debugger
            setOpen(false)
            toast.success("New API Endpoint created!")
        } catch(error) {
            debugger
            setUrlError(response.url)
            setIntervalError(response.interval)
        } finally {
            setBusy(false)
        }
    };

    return (
        <>
            <button
                type="button"
                aria-label="Add API Endpoint"
                title="Add API Endpoint"
                onClick={openDialog}
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 5v14M5 12h14" />
                </svg>
            </button>

            {open &&
                createPortal(
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                        onMouseDown={(e) => {
                            if (e.target === e.currentTarget) closeDialog();
                        }}
                    >
                        <form
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="add-api-title"
                            onSubmit={save}
                            noValidate
                            className="w-full max-w-md rounded-lg border border-gray-700 bg-gray-900 p-5 shadow-xl"
                        >
                            <h2 id="add-api-title" className="text-lg font-semibold text-gray-100">
                                Add API
                            </h2>

                            <div className="mt-4 flex flex-col gap-4">
                                <label className="text-sm font-medium text-gray-300">
                                    URL
                                    <input
                                        type="url"
                                        value={uri}
                                        onChange={(e) => setUri(e.target.value)}
                                        placeholder="https://example.org/health"
                                        disabled={busy}
                                        className={inputClass}
                                        autoFocus
                                    />
                                </label>
                                <p
                                    role="alert"
                                    className="mt-3 min-h-5 text-sm text-red-400"
                                >
                                    {urlError}
                                </p>

                                <label className="text-sm font-medium text-gray-300">
                                    Interval (seconds)
                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={interval}
                                        onChange={(e) => setInterval(e.target.value)}
                                        disabled={busy}
                                        className={inputClass}
                                    />
                                </label>
                                <p
                                    role="alert"
                                    className="mt-3 min-h-5 text-sm text-red-400"
                                >
                                    {intervalError}
                                </p>
                            </div>

                            <div className="mt-2 flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={closeDialog}
                                    disabled={busy}
                                    className="rounded-md border border-gray-600 px-4 py-1.5 text-sm font-medium text-gray-200 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 disabled:opacity-60"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={busy}
                                    className="rounded-md bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-60"
                                >
                                    {busy ? "Saving..." : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>,
                    document.body
                )}
        </>
    );
}

// Example usage:
//
// <AddApiButton endpoint="http://localhost:8080/api/monitors" />