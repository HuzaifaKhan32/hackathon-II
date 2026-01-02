const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...(options.headers || {}), // Removed 'as any'
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response
      .json()
      .catch(() => ({ detail: "Network error" }));
    const errorMessage = (errorBody as { detail?: string }).detail || "Something went wrong";
    const customError = new Error(errorMessage);
    (customError as any).status = response.status; // Attach the status code
    throw customError;
  }

  if (response.status === 204) {
    return;
  }

  return response.json();
}

  

  export async function sendChatMessage(userId: string, message: string) {

  

    return fetchAPI(`/api/${userId}/chat`, {

  

      method: "POST",

  

      body: JSON.stringify({ message }),

  

    });

  

  }

  

  

  

  export async function fetchChatHistory(userId: string) {

  

    return fetchAPI(`/api/${userId}/chat/history`);

  

  }

  

  

  