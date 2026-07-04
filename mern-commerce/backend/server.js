const dotenv = require("dotenv");
dotenv.config();
console.log("JWT_SECRET =", process.env.JWT_SECRET);
console.log("REFRESH_SECRET =", process.env.REFRESH_SECRET);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const http = require("http");
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;
const orderRoutes = require("./routes/orderRoutes");
const productRoutes = require("./routes/productRoutes");

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use(
  "/api/payment",
  require(
    "./routes/paymentRoutes"
  )
);


server.listen(PORT, () => {
  console.log(`Server Running`);
});