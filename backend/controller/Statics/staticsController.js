const Company = require("../../models/Companies/Company");
const Invoice = require("../../models/SubscriptionAndInvoices/Invoice");
const catchAsync = require("../../utils/catchAsync");

exports.getLineChartStatics = catchAsync(async (req, res) => {
const oneYearAgo = new Date();
oneYearAgo.setMonth(oneYearAgo.getMonth() - 12);

const mrr = await Invoice.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$issue_date" },
        month: { $month: "$issue_date" }
      },
      revenue: {
        $sum: "$amount"
      }
    }
  },
//   {
//     $sort: {
//       "_id.year": 1,
//       "_id.month": 1
//     }
//   },
  {
    $project: {
      _id: 0,
      m: {
        $let: {
          vars: {
            months: [
              "",
              "يناير", "فبراير", "مارس", "أبريل",
              "مايو", "يونيو", "يوليو", "أغسطس",
              "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
            ]
          },
          in: { $arrayElemAt: ["$$months", "$_id.month"] }
        }
      },
      v: "$revenue"
    }
  }
]);
    res.status(200).json({
        status: "success",
        data: {
            chartStatics: mrr
        }
    })
});

exports.getDonateChartsStatics = catchAsync(async (req, res) => {
  const data = await Company.aggregate([
    {
      $group: {
        _id: "$package",
        count: { $sum: 1 }
      }
    },
    {
      $project: {
        _id: 0,
        label: {
          $switch: {
            branches: [
              { case: { $eq: ["$_id", "أساسى"] }, then: "أساسى" },
              { case: { $eq: ["$_id", "إحترافى"] }, then: "إحترافى" },
              { case: { $eq: ["$_id", "مؤسسى "] }, then: "مؤسسى" }
            ],
            default: "غير محدد"
          }
        },
        value: "$count"
      }
    },
    {
      $sort: { label: 1 }
    }
  ]);

  res.status(200).json({
    status: "success",
    packages: data
  });
});
exports.getDashboardKPI = catchAsync(async(req, res) => {
       const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

      const [monthlyRevenue] = await Invoice.aggregate([
        {
          $match: {
            issue_date: {
              $gte: startOfMonth,
              $lt: startOfNextMonth,
            },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: "$amount" },
          },
        },
      ]);
    const [companyStats] = await Company.aggregate([
     {
        $facet: {
            status1: [
            { $match: { status: "1" } }
            ],
            status2: [
            { $match: { status: "2" } }
            ]
        }
        },
        {
            $group: {
                _id: null,
                status1: { $sum: { $size: "$status1" } },
                status2: { $sum: { $size: "$status2" } }
            }
        },
        {
            $project: {
                _id: 0
            }
        }
      
    ]);
    res.status(200).json({
        status: "success",
        data: {
            dashboardKPI:[
            {
                title: "الإيرادات الشهرية",
                value: monthlyRevenue?.revenue || 0
            },
            {
                title:"الشركات المشتركة",
                value: companyStats?.status1 || 0
            },
            {
                title:"الشركات التجريبية",
                value: companyStats?.status2 || 0
            }
            ]
        }
    })
});
exports.getLatestCompanies = catchAsync(async(req, res) => {
    const companies = await Company.find().sort({ createdAt: -1 }).limit(3);
    res.status(200).json({
        status: "success",
        data: {
            companies
        }
    })
});

exports.getUnpaidInvoices = catchAsync(async(req, res) => {
    const invoices = await Invoice.find({ status: "متأخرة" });
     const unpaidInvoices = invoices.reduce((acc, invoice) => acc + invoice.amount, 0);
    res.status(200).json({
        status: "success",
        unpaidInvoices
    })
});
exports.getExperimentalCompanies = catchAsync(async(req, res) => {
    const companies = await Company.find({ status: "2" });
    res.status(200).json({
        status: "success",
        companiesCount: companies.length,
        
    })
});
