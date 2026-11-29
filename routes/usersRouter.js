const { Router } = require("express");
const usersController = require("../controllers/userController");
const userRouter = Router();

usersRouter.get("/", usersController.userListGet);
usersRouter.get("/create", usersController.userCreateGet);
userRouter.post("/create", usersController.userCreatePost);

module.exports = usersRouter;