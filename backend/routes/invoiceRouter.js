const app = require("../app")
const express = require('express');
const { addInvoice } = require("../controller/SubscriptionsAndInvoices/InvoiceController");
const router = express.Router()
router.route("/").post(addInvoice)
module.exports = router