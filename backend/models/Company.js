const mongoose = require('mongoose')
const CompanySchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    phone:{type:String,required:true},
    logo:{type:String,required:true},
    address:{type:String,required:true},
    website:{type:String,required:true},
    description:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}
});
const Company = mongoose.model("Company",CompanySchema);
 module.exports = Company;