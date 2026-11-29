const usersStorage = require("../storages/usersStorage");

exports.usersListGet = (req, res) => {
    res.render("index", {
        title: "User list",
        users: userStorage.getUsers(),
    });
};

exports.userCreateGet = (req, res) => {
    res.render("createUser", {
        title: "Create User",
    });
};

exports.userCreatePost = (req, res) => {
    const { firstName, lastName } = req.body;
    userStorage.addUser({ firstName, lastName });
    res.redirect("/");
};