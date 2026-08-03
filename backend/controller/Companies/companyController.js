const Company = require('../../models/Companies/Company');
const CompanyUser = require('../../models/Companies/CompanyUser');
const Package = require('../../models/Packages/Package');
const jwt = require("jsonwebtoken");
const catchAsync = require('../../utils/catchAsync');
const AppError = require('../../utils/appError');
const crypto = require('crypto');
exports.addCompany = catchAsync(async (req, res) => {
    const company = await Company.create(req.body);
    await CompanyUser.create({
        user_email: `admin-${company._id}@akary.local`,
        user_password: "123456",
        user_name: `${company.name} Owner`,
        company_id: company._id
    })
    res.status(201).json({
        data: {
            company
        }
    })
})
exports.getLatestCompany = async (req, res, next) => {
    req.query.limit = "1"
    next()
}
exports.getCompanies = async (req, res) => {
    const queryObj = { ...req.query };
    let totalPages = 0;
    const excludeFields = ["page", "limit"];
    excludeFields.forEach((el) => delete queryObj[el]);
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 100;
    const skip = (page - 1) * limit;
    if (queryObj.name) {
        queryObj.name = {
            $regex: queryObj.name,
            $options: "i",
        };
    }
    let companies = await Company.find(queryObj).sort({ created_at: -1 }).skip(skip).limit(limit).select("-__v")
    if (req.query.page) {
        const allCompanies = await Company.countDocuments(queryObj);
        totalPages = Math.ceil(allCompanies / limit);
        if (skip >= allCompanies) {
            return res.status(404).json({ message: "No companies found" })
        }
    }

    try {
        res.status(200).json({
            data: {
                companies,
                totalPages,
            }
        })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

exports.getCompanyStatus = (req, res) => {
    const CompanyStatus = [
        {
            id: 1,
            label: "نشط",
            value: "1",
        },
        {
            id: 2,
            label: "تجريبى",
            value: "2",
        },
        {
            id: 3,
            label: "منتهى",
            value: "3",
        }
    ]
    res.status(200).json({
        data: {
            status: CompanyStatus
        }
    })
    try {

    } catch (error) {
        res.status(400).json({
            status: "failed",
            message: error,
        })
    }
}
exports.getCompany = async (req, res) => {
    const company = await Company.findById(req.params.id);
    try {
        res.status(200).json({
            data: {
                company
            }
        })
    } catch (error) {
        res.status(400).json({ message: error })
    }
}
exports.deleteCompany = async (req, res) => {
    const company = await Company.findByIdAndDelete(req.params.id);
    try {
        res.status(200).json({
            data: {
                company
            }
        })
    } catch (error) {
        res.status(400).json({ message: error })
    }
}
exports.updateCompany = catchAsync(async (req, res) => {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    })
    res.status(200).json({
        data: {
            company
        }
    })
})
exports.updateCompanyStatus = catchAsync(async (req, res) => {
    const company = await Company.findByIdAndUpdate(req.params.id, {
        status: req.body.status
    }, {
        new: true,
        runValidators: true
    })
    res.status(200).json({
        data: {
            company
        }
    })
})


exports.getCompanyPackages = catchAsync(async (req, res) => {
    const companyPackages = await Package.find();
    const packages = companyPackages.map(package => package.package_name)
    res.status(200).json({
        data: {
            packages
        }
    })
})

exports.createUser = catchAsync(async (req, res, next) => {
    const { user_email, user_password, company_id } = req.body
    const exists = await CompanyUser.findOne({
        user_email,
        company_id
    });

    if (exists) {
        return next(new AppError("Headquarter already exists", 409))
    }

    if (!user_email || !user_password) {
        return next(new AppError("Please provide email and password", 400));
    }
    const companyUser = await CompanyUser.create(req.body)
    res.status(200).json({
        status: "success",
        companyUser
    });
    // const { email, password ,company_id } = req.body;
    // console.log(company_id ,req.user._id)

    // const companyUser = await CompanyUser.findOne({ email: email, company:company_id  }).select("+password");

    // if(!companyUser || !(await companyUser.comparePassword(password,companyUser.password))) {
    //     return next(new AppError("Invalid email or password", 401));
    // }
    //  const token = jwt.sign({ id: companyUser._id }, 
    //     process.env.JWT_SECRET, {
    //     expiresIn: process.env.JWT_EXPIRES_IN
    // });
    // res.status(200).json({
    //     status: "success",
    //     token,
    //     companyUser
    // });
})

exports.getUsers = catchAsync(async (req, res, next) => {
    const users = await CompanyUser.find({ company_id: req.params.id });
    res.status(200).json({
        status: "success",
        users
    });
})
