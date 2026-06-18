const Invoice = require("../../models/SubscriptionAndInvoices/Invoice");
const catchAsync = require("../../utils/catchAsync");

exports.addInvoice = catchAsync(async (req,res)=>{
 const invoice = await Invoice.create({
  invoice_id: "INV-" + (await Invoice.countDocuments()),
  company_name: req.body.company_name,
  package: req.body.package,
  amount: req.body.amount,
  issue_date: req.body.issue_date,
  due_date: req.body.due_date,
  status: req.body.status
 })
  res.status(200).json({
    stauts:"success",
    data:{
      invoice
    }
  })
})
exports.getInvoices = catchAsync(async (req,res)=>{
  const queryObj = {...req.query};
  let totalPages=0;
  const excludeFields = ["page","limit"];
  excludeFields.forEach((el) => delete queryObj[el]);
  const page =req.query.page * 1 || 1;
  const limit = req.query.limit * 1 || 100;
  const skip = (page -1 ) * limit;
  const invoices = await Invoice.find(queryObj).skip(skip).limit(limit).
  select("-__v");
    if(req.query.page){
        const allInvoices = await Invoice.countDocuments(queryObj);
        totalPages = Math.ceil(allInvoices / limit);
        if(skip>=allInvoices){
        return res.status(404).json({message:"No invoices found"})
    }
  }
   res.status(200).json({
    stauts:"success",
    data:{
      invoices,
      totalPages,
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
exports.getInvoiceStatus = catchAsync(async (req,res)=>{
  const STATUS = ["مدفوعة", "معلقة", "متأخرة", "ملغاة"];
  res.status(200).json({
    stauts:"success",
    data:{
      status:STATUS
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


exports.getCompanies = catchAsync(async (req,res)=>{
    const result = await Invoice.aggregate([
  {
    $group: {
      _id: null,
      names: {
        $push: "$company_name"
      }
    }
  }
]);
    res.status(200).json({
        data:{
            result:result[0]?.names || []
        }
    })
})

exports.deleteInvoice = catchAsync(async (req,res)=>{
    const invoice = await Invoice.findByIdAndDelete(req.params.id);
    res.status(200).json({
        data:{
            invoice
        }
    })
})

