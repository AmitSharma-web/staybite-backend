import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/user.model.js";
import bcrypt from "bcrypt";

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        const adminEmail = "admin@example.com";
        const adminPassword = "password123";

        // Check if admin exists
        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            console.log("Admin user already exists");
            process.exit();
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminPassword, salt);

        // Create admin user
        const adminUser = await User.create({
            fullName: "Admin User",
            email: adminEmail,
            password: hashedPassword,
            role: "ADMIN",
        });

        console.log("Admin User Created Successfully");
        console.log("Email: " + adminEmail);
        console.log("Password: " + adminPassword);
        process.exit();
    } catch (error) {
        console.error("Error creating admin:", error);
        process.exit(1);
    }
};

createAdmin();
