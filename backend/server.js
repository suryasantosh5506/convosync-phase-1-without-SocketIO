require("dotenv").config();
const express = require("express");
const connectDB = require("./Connection/connectDB");
const cors = require("cors");
const authRoutes = require("./Routes/authRoutes");
const userRoutes = require("./Routes/userRoutes");
const conversationRoutes = require("./Routes/conversationRoutes");

const app = express();
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use("/api/auth/", authRoutes);
app.use("/api/users/", userRoutes);
app.use("/api/conversations/", conversationRoutes);

const PORT = process.env.PORT || 3000;

app.get("/test", (req, res) => {
  res.json({ message: "Server works" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
