const express = require('express');
const router = express.Router();
const { getLineChartStatics, getDashboardKPI, 
    getDonateChartsStatics, getLatestCompanies, getUnpaidInvoices, 
    getExperimentalCompanies } = 
    require('../../controller/Statics/staticsController');
    const { protect } = require('../../controller/Headquarter/headquarterController');
router.route("/latest-companies").get(protect, getLatestCompanies)
router.route("/line-chart").get(protect, getLineChartStatics)
router.route("/dashboard-kpi").get(protect, getDashboardKPI)
router.route("/donate-charts").get(protect, getDonateChartsStatics)
router.route("/unpaid-invoices").get(protect, getUnpaidInvoices)
router.route("/experimental-companies").get(protect, getExperimentalCompanies)
module.exports = router;