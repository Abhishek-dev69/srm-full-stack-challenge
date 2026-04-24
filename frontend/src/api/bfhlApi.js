const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:3000").replace(/\/$/, "");

async function postBfhl(payload) {
  const response = await fetch(`${API_BASE_URL}/bfhl`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(data?.error || "Unable to process the request.");
    error.statusCode = response.status;
    error.details = data;
    throw error;
  }

  return data;
}

export { API_BASE_URL, postBfhl };

