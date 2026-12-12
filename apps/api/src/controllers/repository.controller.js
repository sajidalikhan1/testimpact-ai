
const repositoryService = require("../services/repository.service");

function validateRepository(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Please provide valid repository details.";
  }

  const requiredFields = ["name", "url", "language"];

  for (const field of requiredFields) {
    if (typeof data[field] !== "string" || !data[field].trim()) {
      return `${field} is required.`;
    }
  }

  try {
    const parsedUrl = new URL(data.url.trim());

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return "Repository URL must use HTTP or HTTPS.";
    }
  } catch {
    return "Please enter a valid repository URL.";
  }

  if (
    data.branch !== undefined &&
    typeof data.branch !== "string"
  ) {
    return "Branch must be a string.";
  }

  if (
    data.description !== undefined &&
    typeof data.description !== "string"
  ) {
    return "Description must be a string.";
  }

  return null;
}

function getRepositories(req, res) {
  const repositories = repositoryService.getAllRepositories();

  return res.status(200).json({
    success: true,
    count: repositories.length,
    data: repositories,
  });
}

function getRepository(req, res) {
  const repository = repositoryService.getRepositoryById(req.params.id);

  if (!repository) {
    return res.status(404).json({
      success: false,
      message: "Repository not found.",
    });
  }

  return res.status(200).json({
    success: true,
    data: repository,
  });
}

function createRepository(req, res) {
  const validationError = validateRepository(req.body);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  const repository = repositoryService.createRepository(req.body);

  return res.status(201).json({
    success: true,
    message: "Repository created successfully.",
    data: repository,
  });
}

function updateRepository(req, res) {
  const validationError = validateRepository(req.body);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  const repository = repositoryService.updateRepository(
    req.params.id,
    req.body
  );

  if (!repository) {
    return res.status(404).json({
      success: false,
      message: "Repository not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Repository updated successfully.",
    data: repository,
  });
}

function deleteRepository(req, res) {
  const deleted = repositoryService.deleteRepository(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Repository not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Repository deleted successfully.",
  });
}

module.exports = {
  getRepositories,
  getRepository,
  createRepository,
  updateRepository,
  deleteRepository,
};
