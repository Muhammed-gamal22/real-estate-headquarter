const dotenv = require("dotenv");
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config({ path: "./config.env" });
const connectDB = require("../utils/db");
const Headquarter  = require("../models/Headquarter/Headquarter");

async function createHeadquarter() {
  await connectDB();

  const exists = await Headquarter.findOne({
    email: "admin@headquarter.com",
  });

  if (exists) {
    console.log("Headquarter already exists");
    process.exit();
  }

  await Headquarter.create({
    name: "Headquarter Admin",
    email: "admin@headquarter.com",
    password: "123456",
    role: "super-admin",
  });

  console.log("Headquarter created successfully");
  process.exit();
}

createHeadquarter();