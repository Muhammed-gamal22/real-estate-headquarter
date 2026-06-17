const mongoose = require("mongoose");
const InvoiceSchema = new mongoose.Schema({
    invoice_id:{type: String,required:true},
    company_name:{type: String,required:true},
    package:{type: String,required:true},
    amount:{type :Number,required:true},
    issue_date:{type:String, required:true},
    due_date:{type:String,required:true},
    status:{type:String,required:true}
})
// },{
//     toJSON:{
//         virtuals:true
//     },
//     toObject:{
//         virtuals:true
//     }
// })
// InvoiceSchema.virtual("status_name").get(function(){
//     if(this.status === 1) return "مدفوعة"
//     if(this.status === 2) return "معلقة"
//     if(this.status === 3) return "متأخرة"
//     if(this.status === 4) return "ملغاة"
// })
const Invoice = mongoose.model("Invoice",InvoiceSchema)
module.exports = Invoice