import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const prisma = new PrismaClient();

app.get("/", async (req, res) => {
  const users = await prisma.user.findMany();
  res.status(200).json({ success: true, message: "Users fetched!", users });
});

app.post("/user", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password)
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });

    const newUser = await prisma.user.create({
      data: { name, email, phone, password },
    });

    res.status(201).json({
      success: true,
      message: "User created successfully!",
      data: newUser,
    });
  } catch (error) {
    console.log("User creating error:", error.message);
    res.status(500).json({
      success: false,
      message:
        "Something went wrong while creating new User. Please try again!",
    });
  }
});

app.listen(8080, () => {
  console.log("server is running at 8080");
});
