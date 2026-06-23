const express = require('express');
const router = express.Router();
const { getLineChartStatics, getDashboardKPI, 
    getDonateChartsStatics, getLatestCompanies, getUnpaidInvoices, getExperimentalCompanies } = require('../../controller/Statics/staticsController');
router.route("/latest-companies").get(getLatestCompanies)
router.route("/line-chart").get(getLineChartStatics)
router.route("/dashboard-kpi").get(getDashboardKPI)
router.route("/donate-charts").get(getDonateChartsStatics)
router.route("/unpaid-invoices").get(getUnpaidInvoices)
router.route("/experimental-companies").get(getExperimentalCompanies)
module.exports = router;