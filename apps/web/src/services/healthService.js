
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export async function getApiHealth({ signal } = {}) {
  const response = await fetch(`${API_BASE_URL}/health`, {
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || `API request failed: ${response.status}`
    );
  }

  return data;
}
