const express = require('express');
const { companyRouter, companyPackagesRouter, companyStatusRouter } = require('./routes/Companies/companyRouter');
const AppError = require('./utils/appError');
const invoiceRouter = require("./routes/invoiceRouter")
const globalAppError = require("./controller/errorController")
const packagesRouter = require("./routes/Packages/packagesRouter")
const announcementsRouter = require("./routes/Announcements/announcementRouter")
const staticsRouter = require("./routes/Statics/staticsRouter")
const userRouter = require("./routes/Headquarter/hqRouter")
const { protect } = require("./controller/Headquarter/headquarterController")

const app = express();
const cors = require("cors");
app.use(express.json());
app.use(cors());
// app.use(
//     cors({
//       origin: "http://localhost:8080",
//       credentials: true,
//     })
//   );
app.use("/headquarters", userRouter)
app.use("/invoices", protect, invoiceRouter)
app.use("/announcements", protect, announcementsRouter)
app.use("/companies", protect, companyRouter);
app.use("/packages", protect, companyPackagesRouter)
app.use("/status", protect, companyStatusRouter)
app.use("/all-packages", protect, packagesRouter)
app.use("/statics", protect, staticsRouter)

app.use((req, res, next) => {
    next(new AppError(`can't find ${req.originalUrl} on this server`, 404));
})
app.use(globalAppError)
module.exports = app;
