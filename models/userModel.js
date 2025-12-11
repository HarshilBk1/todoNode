let users = [];

module.exports = {
    getAllUsers() {
        return users;
    },

    addUser(user) {
        users.push(user);
    },

    deleteUser(id) {
        users = users.filter(u => u.id !== id);
    },

    getUserById(id) {
        return users.find(u => u.id === id);
    },

    updateUser(id, updatedUser) {
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedUser };
        }
    }
};
