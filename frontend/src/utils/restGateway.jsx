
export async function makeRequest(method, path, body) {
    const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/${path}`, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    })
    if (!res.ok) throw new Error("Request failed")
}

