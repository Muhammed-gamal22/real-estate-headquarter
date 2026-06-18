const express = require('express');
const packagesRouter = express.Router();
const { getAllPackages, createPackage } = 
require('../../controller/Packages/packagesController');
packagesRouter.route('/').get(getAllPackages).post(createPackage);
module.exports = packagesRouter;
