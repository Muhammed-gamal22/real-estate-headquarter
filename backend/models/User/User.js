const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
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
    password:{
        type:String,
        required:true,
        select:false,
        minlength: [6, "Password must be at least 6 characters"],
    },
    role:{
        type:String,
        default:"super-admin",
        enum:["super-admin", "admin"]
    },
    passwordResetToken: String,
    passwordResetExpires: Date
});
userSchema.pre("save", async function() {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.comparePassword = async function(candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
};
userSchema.methods.createPasswordResetToken = function() {
     const resetToken = crypto.randomBytes(32).toString('hex');
     this.passwordResetToken  = crypto.createHash("sha256").update(resetToken).digest("hex"); 
     this.passwordResetExpires = Date.now() + 10 * 60 * 1000; 
     return resetToken;

};

const User = mongoose.model("User", userSchema);
module.exports = User;