const catchAsync = require("../../utils/catchAsync");
const User = require("../../models/User/User");
const jwt = require("jsonwebtoken");
const AppError = require("../../utils/appError");
const sendEmail = require("../../utils/email");
exports.login = catchAsync(async (req, res,next) => {
    const { email, password } = req.body;
     const user = await User.findOne({ email: req.body.email }).
    select("+password");
    if (!email || !password ) {
        return next(new AppError("Please provide email and password", 400));
    }
   
        if(!user || !(await user.comparePassword(password,user.password))) {
            return next(new AppError("Invalid email or password", 401));
        }
        const token = jwt.sign({ id: user._id }, 
            process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        });
       res.status(200).json({
        status: "success",
        token,
        user
    });
});

exports.protect = catchAsync(async (req, res, next) => {
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }
    if(!token) {
        return next(new AppError("You are not logged in! Please log in to get access.", 401));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const currentUser = await User.findById(decoded.id);
    if(!currentUser) {
        return next(new AppError("The user belonging to this token does no longer exist.", 401));
    }
    req.user = currentUser;
    next();
});
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(new AppError("You do not have permission to perform this action", 403));
        }
        next();
    };
};

exports.forgotPassword = catchAsync(async (req, res, next) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        return next(new AppError("User not found", 404));
    }
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });
    // const resetURL = `${req.protocol}://${req.get("host")}/users/resetPassword/${resetToken}`;
    const message = `forgotten your password? 
    Submit a PATCH request with your new password and passwordConfirm 
    to: ${resetToken}.
    If you didn't forget your password, please ignore this email!`;
    try{
        console.log("Before sendMail");
     await sendEmail({
        email: user.email,
        subject: "Your password reset token (valid for 10 minutes)",
        message: message
      });

     console.log("After sendMail");
       console.log(info);
     

      res.status(200).json({
        status: "success",
        message: "Password reset token sent to your email"
      });
    }catch(error){
         console.log(error);
       user.passwordResetToken = undefined;
       user.passwordResetExpires = undefined;
       await user.save({ validateBeforeSave: false });
       return next(new AppError("There was an error sending the email. Try again later!", 500));
    }
    // user.password = password;
    // await user.save();
    // res.status(200).json({
    //     status: "success",
    //     message: "Password reset successfully"
    // });
});

exports.headQuarterLogin = catchAsync(async (req, res, next) => {
    const { id , role  } = req.body;
    if (role !== "super-admin") {
        return next(new AppError("You do not have permission to perform this action", 403));
    }
const token = jwt.sign({ 
    id ,
    role: "headquarter" 
}, process.env.JWT_HEAD_QUARTER_SECRET, {
  expiresIn: process.env.JWT_HEAD_QUARTER_EXPIRES_IN
});
  res.status(200).json({
    status: "success",
    token: token
  });
});

