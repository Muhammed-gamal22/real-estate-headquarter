
const express = require("express");
const router = express.Router();
const { login, forgotPassword, companyUserLogin } = require("../../controller/Headquarter/headquarterController");
router.route("/login").post(login);
router.route("/forgot-password").post(forgotPassword);
router.route("/headquarter-login").post(companyUserLogin);
module.exports = router;