
const express = require("express");
const router = express.Router();
const { login, forgotPassword } = require("../../controller/User/userController");
router.route("/login").post(login);
router.route("/forgot-password").post(forgotPassword);
module.exports = router;