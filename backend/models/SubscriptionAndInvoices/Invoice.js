const mongoose = require("mongoose");
const InvoiceSchema = new mongoose.Schema({
    company:{type: String,required:true},
    package:{type: Number,required:true},
    package_value:{type :Number,required:true},
    release_data:{type:String, required:true},
    due_date:{type:String,required:true},
    status:{type:Number,requied:true}
},{
    toJSON:{
        virtuals:true
    },
    toObject:{
        virtuals:true
    }
})
InvoiceSchema.virtual("status_name").get(function(){
    if(this.status === 1) return "مدفوعة"
    if(this.status === 2) return "معلقة"
    if(this.status === 3) return "متأخرة"
    if(this.status === 4) return "ملغاة"
})
const Invoice = mongoose.model("Invoice",InvoiceSchema)
module.exports = Invoice