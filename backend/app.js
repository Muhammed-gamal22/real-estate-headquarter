const express = require('express');
const companyRouter = require('./routes/companyRouter');
const app = express();
app.use(express.json());
app.use("/companies",companyRouter);
module.exports = app;
