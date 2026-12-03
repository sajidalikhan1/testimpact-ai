const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function runAnalysis(payload) {
  const response = await fetch(`${API_URL}/api/v1/analysis`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Analysis failed. Please try again."
    );
  }

  return result.data;
}

export async function checkApiHealth() {
  const response = await fetch(`${API_URL}/api/v1/health`);

  if (!response.ok) {
    throw new Error("Backend API is unavailable.");
  }

  return response.json();
}