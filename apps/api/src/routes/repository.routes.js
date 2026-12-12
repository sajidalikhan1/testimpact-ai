
const express = require("express");
const repositoryController = require("../controllers/repository.controller");

const router = express.Router();

router.get("/", repositoryController.getRepositories);
router.post("/", repositoryController.createRepository);
router.get("/:id", repositoryController.getRepository);
router.put("/:id", repositoryController.updateRepository);
router.delete("/:id", repositoryController.deleteRepository);

module.exports = router;
