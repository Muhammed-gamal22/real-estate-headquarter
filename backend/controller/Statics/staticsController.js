const Company = require("../../models/Companies/Company");
const Invoice = require("../../models/SubscriptionAndInvoices/Invoice");

exports.getLineChartStatics = async(req, res) => {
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
}

exports.getDonateChartsStatics = async (req, res) => {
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
              { case: { $eq: ["$_id", "1"] }, then: "أساسي" },
              { case: { $eq: ["$_id", "2"] }, then: "احترافي" },
              { case: { $eq: ["$_id", "3"] }, then: "مؤسسي" }
            ],
            default: "غير معروف"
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
};
exports.getDashboardKPI = async(req, res) => {
    const  [monthlyRevenue] = await Invoice.aggregate([
    {
    $match: {
        $expr: {
        $and: [
            { 
                $eq: [{ $year: "$issue_date" }, 
                { $year: new Date() }] 
            },
            { 
                $eq: [{ $month: "$issue_date" },
                 { $month: new Date() }] 
            }
        ]
        }
    }
    },
        {
            $group: {
                _id: null,
                revenue: {
                    $sum: "$amount"
                }
            }
        },
        {
            $project: {
                _id: 0
            }
        }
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
}