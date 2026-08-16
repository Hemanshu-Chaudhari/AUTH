import express from "express";
import dotenv from "dotenv";
import connDb from "./config/db.js";
import userRouter from "./routes/userRouter.js";

dotenv.config();
const app = express();

connDb();
app.use(express.json());
app.use("/api", userRouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
} );

const PORT = process.env.PORT || 5000;

app.listen(process.env.PORT, () => {
  console.log("Server is running on port " + process.env.PORT);
});
