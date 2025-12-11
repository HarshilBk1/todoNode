const User = require("../models/userModel");
const { v4: uuidv4 } = require("uuid");

// Show all users
exports.showUsers = (req, res) => {
    res.render("index", { users: User.getAllUsers() });
};

// Show create form
exports.showCreateForm = (req, res) => {
    res.render("create");
};

// Add user
exports.addUser = (req, res) => {
    const { name, number } = req.body;

    User.addUser({
        id: uuidv4(),
        name,
        number
    });

    res.redirect("/add");
};

// AJAX Delete
exports.deleteUser = (req, res) => {
    const { id } = req.params;
    User.deleteUser(id);
    res.json({ success: true });
};

// Show Edit form
exports.showEditForm = (req, res) => {
    const { id } = req.params;
    const user = User.getUserById(id);
    res.render("edit", { user });
};

// Update user
exports.updateUser = (req, res) => {
    const { id } = req.params;
    const { name, number } = req.body;

    User.updateUser(id, { name, number });

    res.redirect("/add");
};
