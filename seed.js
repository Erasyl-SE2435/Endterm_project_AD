require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Brand = require("./models/Brand");
const TV = require("./models/TV");
const User = require("./models/User");

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("connected");

  await Brand.deleteMany({});
  await TV.deleteMany({});
  await User.deleteMany({});

  const brands = await Brand.insertMany([
    { name: "Samsung", country: "South Korea" },
    { name: "LG", country: "South Korea" },
    { name: "Sony", country: "Japan" },
    { name: "TCL", country: "China" },
    { name: "Hisense", country: "China" }
  ]);

  const [samsung, lg, sony, tcl, hisense] = brands;

  await TV.insertMany([
    { model: "Samsung QN90C", price: 1499, size: 55, resolution: "4K", brand: samsung._id, stock: 10, tags:["neo-qled","gaming"] },
    { model: "Samsung S90C OLED", price: 1799, size: 65, resolution: "4K", brand: samsung._id, stock: 6, tags:["oled"] },
    { model: "LG C3 OLED", price: 1699, size: 65, resolution: "4K", brand: lg._id, stock: 7, tags:["oled"] },
    { model: "LG QNED80", price: 999, size: 55, resolution: "4K", brand: lg._id, stock: 12, tags:["qned"] },
    { model: "Sony X90L", price: 1299, size: 65, resolution: "4K", brand: sony._id, stock: 8, tags:["xr-processor"] },
    { model: "Sony A80L OLED", price: 1899, size: 65, resolution: "4K", brand: sony._id, stock: 4, tags:["oled"] },
    { model: "TCL QM8", price: 1199, size: 65, resolution: "4K", brand: tcl._id, stock: 11, tags:["mini-led"] },
    { model: "TCL S4", price: 399, size: 50, resolution: "4K", brand: tcl._id, stock: 20, tags:["budget"] },
    { model: "Hisense U8K", price: 999, size: 65, resolution: "4K", brand: hisense._id, stock: 9, tags:["mini-led"] },
    { model: "Hisense A6H", price: 349, size: 50, resolution: "4K", brand: hisense._id, stock: 18, tags:["budget"] }
  ]);

  const adminHash = await bcrypt.hash("admin123", 10);
  const userHash = await bcrypt.hash("user123", 10);
  await User.create([
    { username: "admin", passwordHash: adminHash, role: "admin" },
    { username: "user", passwordHash: userHash, role: "user" }
  ]);

  console.log("seed done. admin/admin123, user/user123");
  await mongoose.disconnect();
}
run().catch(e => { console.error(e); process.exit(1); });
