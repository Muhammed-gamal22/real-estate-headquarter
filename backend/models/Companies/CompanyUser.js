const mongoose = require('mongoose')
const bcrypt = require("bcryptjs");
const CompanyUserSchema = new mongoose.Schema({
    company_id:{
      type:String,
      required:true
     },
    user_name:{
        type:String,
        required:[true,"username is required"]
    },

     user_email: {
        type: String,
        required: [true, "Email is required"],
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Invalid email address"
       ]
        },
        user_password:{
         type:String,
         required:true,
         select:false,
         minlength: [6, "Password must be at least 6 characters"],
        },
        user_role:{
            type:String,
            required:[true,"role is required"]
        },
        user_status: {
        type: String,
        enum: ["active", "inactive", "pending"],
        default: "pending",
        required: true,
        },
        user_last_login: {
        type: Date,
        default: null,
        }
    });

    CompanyUserSchema.pre("save", async function() {
        if (!this.isModified("password")) return;
        this.password = await bcrypt.hash(this.password, 12);
    });
  CompanyUserSchema.methods.comparePassword = async function(candidatePassword, userPassword) {
      return await bcrypt.compare(candidatePassword, userPassword);
  };
const CompanyUser = mongoose.model("CompanyUser",CompanyUserSchema);
module.exports = CompanyUser;