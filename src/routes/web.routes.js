const express = require("express");
const router = express.Router();
const controller = require("../controllers/web.controller");

router.get("/", controller.home);
router.get("/usuarios/nuevo", controller.newUserForm);
router.post("/usuarios/nuevo", controller.createUser);

module.exports = router;
