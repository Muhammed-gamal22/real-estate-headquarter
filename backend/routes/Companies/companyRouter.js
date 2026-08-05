const express = require('express');
const { addCompany, getCompanies, getCompany, deleteCompany, getLatestCompany,
    getCompanyStatus, updateCompany, updateCompanyStatus, getCompanyPackages, createUser, getUsers } = require('../../controller/Companies/companyController');
const companyRouter = express.Router();
const companyPackagesRouter = express.Router();
const companyStatusRouter = express.Router();
companyRouter.route("/get-latest").
    get(getLatestCompany, getCompanies);
companyPackagesRouter.route("/").get(getCompanyPackages);
companyRouter.route("/").post(addCompany).get(getCompanies);
companyRouter.route("/:id").get(getCompany).delete(deleteCompany).patch(updateCompany).patch(updateCompanyStatus);
companyStatusRouter.route("/").get(getCompanyStatus)
companyRouter.route("/users").post(createUser)
companyRouter.route("/:id/users").get(getUsers)
module.exports = {
    companyRouter,
    companyStatusRouter,
    companyPackagesRouter,
}