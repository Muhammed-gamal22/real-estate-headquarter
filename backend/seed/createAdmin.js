const dotenv = require("dotenv");
// const dns = require("dns");
// dns.setDefaultResultOrder("ipv4first");
// dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config({ path: "./config.env" });
const connectDB = require("../utils/db");
const Headquarter = require("../models/Headquarter/Headquarter");

async function createAdmin() {
  await connectDB();

  const exists = await Headquarter.findOne({
    email: "admin@admin.com",
  });

  if (exists) {
    console.log("Admin already exists");
    process.exit();
  }

  await Admin.create({
    name: "admin",
    email: "admin@admin.com",
    password: "123456",
    role: "admin",
  });

  console.log("Admin created successfully");
  process.exit();
}

createAdmin();