const express = require('express');
const {companyRouter,companyPackagesRouter,companyStatusRouter} = require('./routes/Companies/companyRouter');
const AppError = require('./utils/appError');
const invoiceRouter = require("./routes/invoiceRouter")
const globalAppError =  require("./controller/errorController")
const packagesRouter = require("./routes/Packages/packagesRouter")
const announcementsRouter = require("./routes/Announcements/announcementRouter")
const staticsRouter = require("./routes/Statics/staticsRouter")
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
app.use("/invoices",invoiceRouter)
app.use("/announcements",announcementsRouter)
app.use("/companies",companyRouter);
app.use("/packages",companyPackagesRouter)
app.use("/status",companyStatusRouter)
app.use("/all-packages",packagesRouter)
app.use("/statics",staticsRouter)

app.use((req,next)=>{
next(new AppError(`can't find ${req.originalUrl} on this server`,404));
})
app.use(globalAppError)
module.exports = app;
