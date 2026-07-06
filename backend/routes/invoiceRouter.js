const app = require("../app")
const express = require('express');
const { addInvoice,getInvoices ,getInvoice,updateInvoiceStatus,getInvoiceStatics,deleteInvoice
    ,getCompanies,getInvoiceStatus} = require("../controller/SubscriptionsAndInvoices/InvoiceController");
const { restrictTo,protect } = require("../controller/Headquarter/headquarterController");
const router = express.Router()
router.route("/").post(protect,addInvoice).get(protect,getInvoices)
router.route("/get-companies").get(protect,getCompanies)
router.route("/get-invoice-status").get(protect,getInvoiceStatus)
router.route("/statics").get(protect,getInvoiceStatics)
router.route("/:id").
get(getInvoice).
patch(updateInvoiceStatus).
delete(protect,restrictTo("super-admin"),deleteInvoice)
module.exports = router