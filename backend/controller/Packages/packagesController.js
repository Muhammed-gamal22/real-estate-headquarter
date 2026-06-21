const Package = require('../../models/Packages/Package');
const catchAsync = require('../../utils/catchAsync');

exports.getAllPackages =  catchAsync(async (req, res) => {
   const packages = await Package.find();
    res.status(200).json({
        status: 'success',
        data: packages
    });
});
exports.getPackage = catchAsync(async (req, res) => {
    const package = await Package.findById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: package
    });
});
exports.createPackage = catchAsync(async (req, res) => {
    const package = await Package.create(req.body);
    res.status(201).json({
        status: 'success',
        data: package
    });
});
exports.updatePackage = catchAsync(async (req, res) => {
    const package = await Package.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    res.status(200).json({
        status: 'success',
        data: package
    });
});
exports.deletePackage = catchAsync(async (req, res) => {
    const package = await Package.findByIdAndDelete(req.params.id);
    res.status(200).json({
        status: 'success',
        message: 'Delete package',
        data: package
    });
});
