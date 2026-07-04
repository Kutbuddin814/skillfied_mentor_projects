const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const commentRoutes =
  require(
    "./routes/commentRoutes"
  );

dotenv.config();

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    console.log("MongoDB Connected")
  )
  .catch((err) =>
    console.log(err)
  );


// IMPORT ROUTES
const authRoutes = require("./routes/authRoutes");


// USE ROUTES
app.use("/api/auth", authRoutes);
app.use(
  "/api/auth/blogs",
  require("./routes/blogRoutes")
);

app.get("/", (req, res) => {
  res.send("API Running");
});
app.use(
  "/api/auth/comments",
  commentRoutes
);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});