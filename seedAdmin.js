import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import bcrypt from "bcryptjs";

async function seedAdmin() {
  try {
    console.log("URI =", process.env.MONGODB_URI);

    const { connectDB } = await import("./app/lib/db.js");
    const { default: Admin } = await import("./models/Admin.js");

    await connectDB();

    const exists = await Admin.findOne({
      email: "ankitbedi176@gmail.com",
    });

    if (exists) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      "MNY@2026#3024",
      10
    );

    await Admin.create({
      email: "ankitbedi176@gmail.com",
      password: hashedPassword,
    });

    console.log("Admin Created Successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedAdmin();