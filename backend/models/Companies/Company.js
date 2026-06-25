const mongoose = require('mongoose')
const CompanySchema = new mongoose.Schema({
    name:{type:String,required:true},
    count:{type:Number,select:false},
    email: {
        type: String,
        required: [true, "Email is required"],
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Invalid email address"
       ]
    },
    phone: {
        type: String,
        required: [true, "Phone is required"],
        match: [
            /^\+?[1-9]\d{7,14}$/,
            "Invalid phone number"
        ]
        },
    address:{type: String,required:true},
    logo:{type:String,select:false},
    package:{type:String,required:true},
    commercial_register:{type:Number,required:[true, "Commercial register is required"]},
    status:{type:String,required:true},
    renewal_date:{type:Date,required:true},
    akar_number:{type:String,required:true},
    client_number:{type:String,required:true},
    created_at:{type:Date,default:Date.now}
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