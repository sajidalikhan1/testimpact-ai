
const { randomUUID } = require("crypto");

// Temporary in-memory repository storage.
// Data will reset when the backend restarts.
const repositories = [];

function normalizeRepository(data) {
  return {
    name: data.name.trim(),
    url: data.url.trim(),
    branch: data.branch.trim() || "main",
    language: data.language.trim(),
    description: data.description?.trim() || "",
  };
}

function getAllRepositories() {
  return repositories;
}

function getRepositoryById(id) {
  return repositories.find((repository) => repository.id === id);
}

function createRepository(data) {
  const repository = {
    id: randomUUID(),
    ...normalizeRepository(data),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  repositories.push(repository);

  return repository;
}

function updateRepository(id, data) {
  const index = repositories.findIndex(
    (repository) => repository.id === id
  );

  if (index === -1) {
    return null;
  }

  repositories[index] = {
    ...repositories[index],
    ...normalizeRepository(data),
    updatedAt: new Date().toISOString(),
  };

  return repositories[index];
}

function deleteRepository(id) {
  const index = repositories.findIndex(
    (repository) => repository.id === id
  );

  if (index === -1) {
    return false;
  }

  repositories.splice(index, 1);

  return true;
}

module.exports = {
  getAllRepositories,
  getRepositoryById,
  createRepository,
  updateRepository,
  deleteRepository,
};
