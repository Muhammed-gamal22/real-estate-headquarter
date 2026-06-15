const mongoose = require('mongoose')
const CompanySchema = new mongoose.Schema({
    name:{type:String,required:true},
    count:{type:Number,select:false},
    email:{type:String,required:true},
    phone:{type:String,required:true},
    address:{type: String,required:true},
    logo:{type:String,select:false},
    package:{type:String,required:true},
    status:{type:String,required:true},
    renewal_date:{type:Date,default:Date.now},
    company_info:{
        akar_number:{type:Number,required:true},
        client_number:{type:Number,required:true}
    },
},{
    toJSON:{
        virtuals:true
    },
    toObject:{
        virtuals:true
    }
});

CompanySchema.virtual("package_name").get(function(){
    if(this.package === "1") return "أساسى"
    if(this.package === "2") return "إحترافى"
    if(this.package === "3") return "مؤسسى"
})
CompanySchema.virtual("status_name").get(function(){
    if(this.status === "1") return "نشط"
    if(this.status === "2") return "تجريبى"
    if(this.status === "3") return "منتهى"
})
const Company = mongoose.model("Company",CompanySchema);
module.exports = Company;