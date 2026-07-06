
const express = require("express");
const router = express.Router();
const { login, forgotPassword, headQuarterLogin,protect } = require("../../controller/Headquarter/headquarterController");
router.route("/login").post(login);
router.route("/forgot-password").post(forgotPassword);
router.route("/headquarter-login").post(protect,headQuarterLogin);
module.exports = router;