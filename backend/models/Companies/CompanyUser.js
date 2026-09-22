const mongoose = require('mongoose')
const bcrypt = require("bcryptjs");
const CompanyUserSchema = new mongoose.Schema({
    company_id: {
        type: String,
        required: true
    },
    user_name: {
        type: String,
        required: [true, "username is required"]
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
    user_password: {
        type: String,
        required: true,
        select: false,
        minlength: [6, "Password must be at least 6 characters"],
    },
    user_role: {
        type: String,
        required: [true, "الدور الوظيفي مطلوب"],
        enum: ["مدير النظام", "مدير مبيعات", "وكيل مبيعات", "محاسب"],
        default: "مدير النظام",
    },
});

CompanyUserSchema.pre("save", async function () {
    if (!this.isModified("user_password")) return;
    this.user_password = await bcrypt.hash(this.user_password, 12);
});
CompanyUserSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.user_password);
};
const CompanyUser = mongoose.model("CompanyUser", CompanyUserSchema);
module.exports = CompanyUser;