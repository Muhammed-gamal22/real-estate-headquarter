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
exports.getInvoices = catchAsync(async (req,res)=>{
  const queryObj = {...req.query};
  const excludeFields = ["page","limit"];
  excludeFields.forEach((el) => delete queryObj[el]);
  const page =req.query.page * 1 || 1;
  const limit = req.query.limit * 1 || 100;
  const skip = (page -1 ) * limit;
  const invoices = await Invoice.find(queryObj).skip(skip).limit(limit).
  select("-__v");
   res.status(200).json({
    stauts:"success",
    data:{
      invoices
    }
   })
})
exports.getInvoice = catchAsync(async (req,res)=>{
  const invoice = await Invoice.findById(req.params.id)
   res.status(200).json({
    stauts:"success",
    data:{
      invoice
    }
  })
})
exports.updateInvoiceStatus =catchAsync(async (req,res)=>{
  const invoice = await Invoice.findByIdAndUpdate(req.params.id,req.body,{
    new:true,
    runValidators:true
  })
  res.status(200).json({
    stauts:"success",
    data:{
      invoice
    }
  })
})
exports.getInvoiceStatics = catchAsync(async (req,res)=>{
   const invoiceStatics=await Invoice.aggregate(
    [
      
      {
        $group: {
          _id: null,
          totalPrice: {
            $sum: {
              $cond: [
                { $ne: ["$status", 4] },
                "$package_value",
                0
              ]
            }
          },
          pending_bills: {
            $sum: {
              $cond: [
                { $eq: ["$status", 2] },
                "$package_value",
                0
              ]
            }
          },
          overdue_bills:{
            $sum: {
              $cond: [
                { $eq: ["$status", 3] },
                "$package_value",
                0
              ]
            }
          }
        }
      }
   ]
  )
   res.status(200).json({
    stauts:"success",
    data:{
      invoiceStatics
    }
   })
})