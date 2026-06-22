const express = require('express');
const router = express.Router();
const { getLineChartStatics, getDashboardKPI, getDonateChartsStatics } = require('../../controller/Statics/staticsController');
router.route("/line-chart").get(getLineChartStatics)
router.route("/dashboard-kpi").get(getDashboardKPI)
router.route("/donate-charts").get(getDonateChartsStatics)
module.exports = router;