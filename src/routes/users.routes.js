const express = require("express");
const router = express.Router();
const controller = require("../controllers/users.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.get("/", controller.getUsers);
router.post("/", authMiddleware, controller.createUser);

module.exports = router;
