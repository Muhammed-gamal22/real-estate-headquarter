const express = require('express');
const packagesRouter = express.Router();
const { getAllPackages,deletePackage,createPackage,getPackage,updatePackage } = 
require('../../controller/Packages/packagesController');
packagesRouter.route('/').get(getAllPackages).post(createPackage);
packagesRouter.route('/:id').delete(deletePackage).get(getPackage).patch(updatePackage);
module.exports = packagesRouter;
