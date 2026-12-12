
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
}

export async function getRepositories() {
  return request("/api/v1/repositories");
}

export async function addRepository(repository) {
  return request("/api/v1/repositories", {
    method: "POST",
    body: JSON.stringify(repository),
  });
}

export async function editRepository(id, repository) {
  return request(`/api/v1/repositories/${id}`, {
    method: "PUT",
    body: JSON.stringify(repository),
  });
}

export async function removeRepository(id) {
  return request(`/api/v1/repositories/${id}`, {
    method: "DELETE",
  });
}
