const express = require('express');
const packagesRouter = express.Router();
const { getAllPackages,deletePackage,createPackage } = 
require('../../controller/Packages/packagesController');
packagesRouter.route('/').get(getAllPackages).post(createPackage);
packagesRouter.route('/:id').delete(deletePackage);
module.exports = packagesRouter;
