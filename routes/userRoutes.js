const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Read
router.get("/add", userController.showUsers);

// Create
router.get("/create", userController.showCreateForm);
router.post("/add", userController.addUser);

// Delete (AJAX)
router.delete("/delete/:id", userController.deleteUser);

// Update
router.get("/edit/:id", userController.showEditForm);
router.post("/edit/:id", userController.updateUser);

module.exports = router;
