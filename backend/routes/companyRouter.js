const app = require('../app');
const express = require('express');
const { addCompany,getCompanies,getCompany,deleteCompany } = require('../controller/companyController');
const companyRouter = express.Router();
companyRouter.route("/").post(addCompany).get(getCompanies);
companyRouter.route("/:id").get(getCompany).delete(deleteCompany);
module.exports = companyRouter;