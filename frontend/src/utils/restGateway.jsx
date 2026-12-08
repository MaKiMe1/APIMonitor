import {toast} from 'react-toastify'

/**
 * Makes a request to the backend using given paramters.
 *
 * @param method Http method as a string
 * @param path Path for the request
 * @param body The request body
 */
export async function makeRequest(method, path, body) {
        const res = await fetch(`${import.meta.env.VITE_SERVER_URL}${path}`, {
            method: method,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(body),
        })
        if (!res.ok) {
            toast.error(`Request failed: ${res.status}`, {
            })
            throw new Error(res)
        }
        return res
}

