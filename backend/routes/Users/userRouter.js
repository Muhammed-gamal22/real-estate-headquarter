
const express = require("express");
const router = express.Router();
const { login, forgotPassword, headQuarterLogin } = require("../../controller/User/userController");
router.route("/login").post(login);
router.route("/forgot-password").post(forgotPassword);
router.route("/headquarter-login").post(headQuarterLogin);
module.exports = router;