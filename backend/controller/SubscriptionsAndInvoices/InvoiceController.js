const Invoice = require("../../models/SubscriptionAndInvoices/Invoice");
const catchAsync = require("../../utils/catchAsync");

exports.addInvoice = catchAsync(async (req,res)=>{
 const invoice = await Invoice.create(req.body)
  res.status(200).json({
    stauts:"success",
    data:{
      invoice
    }
  })
})