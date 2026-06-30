const dotenv = require("dotenv");
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config({ path: "./config.env" });
const connectDB = require("../utils/db");
const User = require("../models/User/User");

async function createHeadquarter() {
  await connectDB();

  const exists = await User.findOne({
    email: "admin123@headquarter.com",
  });

  if (exists) {
    console.log("Headquarter already exists");
    process.exit();
  }

  await User.create({
    name: "Headquarter Admin",
    email: "admin123@headquarter.com",
    password: "123456",
    role: "admin",
  });

  console.log("Headquarter created successfully");
  process.exit();
}

createHeadquarter();