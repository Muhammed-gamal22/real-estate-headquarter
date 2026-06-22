const app = require("../app")
const express = require('express');
const { addInvoice,getInvoices ,getInvoice,updateInvoiceStatus,getInvoiceStatics,deleteInvoice
    ,getCompanies,getInvoiceStatus} = require("../controller/SubscriptionsAndInvoices/InvoiceController");
const router = express.Router()
router.route("/").post(addInvoice).get(getInvoices)
router.route("/get-companies").get(getCompanies)
router.route("/get-invoice-status").get(getInvoiceStatus)
router.route("/statics").get(getInvoiceStatics)
router.route("/:id").
get(getInvoice).
patch(updateInvoiceStatus).
delete(deleteInvoice)
module.exports = router