const app = require('../../app');
const express = require('express');
const { addCompany,getCompanies,getCompany,deleteCompany ,getLatestCompany,
    getCompanyStatus,updateCompany,updateCompanyStatus} = require('../../controller/Companies/companyController');
const {getCompanyPackages} = require("../../controller/Companies/companyController")
const companyRouter = express.Router();
const companyPackagesRouter = express.Router();
const companyStatusRouter = express.Router();
companyRouter.route("/get-latest").
get(getLatestCompany,getCompanies);
companyRouter.route("/").post(addCompany).get(getCompanies);
companyRouter.route("/:id").get(getCompany).delete(deleteCompany).patch(updateCompany).patch(updateCompanyStatus);
companyPackagesRouter.route("/").get(getCompanyPackages);
companyStatusRouter.route("/").get(getCompanyStatus)
module.exports ={
    companyRouter,
    companyPackagesRouter,
    companyStatusRouter
}