const app = require("../app")
const express = require('express');
const { addInvoice,getInvoices ,getInvoice,updateInvoiceStatus,getInvoiceStatics} = require("../controller/SubscriptionsAndInvoices/InvoiceController");
const router = express.Router()
router.route("/").post(addInvoice).get(getInvoices)
router.route("/statics").get(getInvoiceStatics)
router.route("/:id").get(getInvoice).patch(updateInvoiceStatus)

module.exports = router